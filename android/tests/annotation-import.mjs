// Regression: actual PDF.js reads existing standard PDF annotations on a
// rotated, cropped page, and reads annotations written by the shared web writer.
import assert from 'node:assert/strict';
import * as pdfjs from '../../vendor/pdfjs/pdf.min.mjs';
import {readPageMarks,readStoredMarks} from '../annotations.mjs';
import {writeTabletInk} from '../../annotate.mjs';
pdfjs.GlobalWorkerOptions.workerSrc = new URL('../../vendor/pdfjs/pdf.worker.min.mjs',import.meta.url).href;

function fixture() {
  const objects=[
    '<< /Type /Catalog /Pages 2 0 R >>',
    '<< /Type /Pages /Kids [3 0 R 4 0 R] /Count 2 >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 600 800] /CropBox [100 150 500 650] /Rotate 90 /Resources << >> /Annots [5 0 R 6 0 R] >>',
    '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << >> >>',
    '<< /Type /Annot /Subtype /Ink /Rect [145 245 355 455] /InkList [[150 250 350 450] [200 300 250 350]] /C [0 0 1] /CA 0.5 /BS << /W 3 >> /F 4 >>',
    '<< /Type /Annot /Subtype /Highlight /Rect [150 250 350 265] /QuadPoints [150 265 350 265 150 250 350 250] /C [1 1 0] /CA 0.4 /F 4 >>'
  ];
  let pdf='%PDF-1.4\n', offsets=[0];
  for(let i=0;i<objects.length;i++) {
    offsets.push(pdf.length);
    pdf+=`${i+1} 0 obj\n${objects[i]}\nendobj\n`;
  }
  const xref=pdf.length;
  pdf+=`xref\n0 ${offsets.length}\n0000000000 65535 f \n`;
  for(const offset of offsets.slice(1)) pdf+=`${String(offset).padStart(10,'0')} 00000 n \n`;
  pdf+=`trailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`;
  return new Blob([pdf],{type:'application/pdf'});
}
const near = (actual,expected) => assert.ok(Math.abs(actual-expected)<0.0001,`${actual} != ${expected}`);
const source=fixture();
const doc=await pdfjs.getDocument({data:new Uint8Array(await source.arrayBuffer())}).promise;
try {
  const marks=await readPageMarks(doc,1);
  assert.equal(marks.length,3);
  assert.deepEqual(marks.map(x=>x.id),['5R','5R','6R']);
  assert.ok(marks.every(x=>x.page===1));
  // 90deg viewport has width 500, height 400; paint starts at crop minimum.
  marks[0].points.forEach((v,i)=>near(v,[.2,.125,.6,.625][i]));
  near(marks[0].width,3/500);
  near(marks[0].opacity,0.5);
  assert.deepEqual(marks[0].color,[0,0,255]);
  const h=marks[2];
  assert.equal(h.quad.length,8);
  near(h.width,15/500);
  near(h.opacity,0.4);
  assert.deepEqual(h.color,[255,255,0]);
  assert.deepEqual(await readPageMarks(doc,2),[]);
} finally {await doc.destroy();}

const newInk={page:2,points:[.1,.2,.4,.5],width:.003,color:[33,75,203],opacity:1};
const saved=await writeTabletInk(pdfjs,source,[newInk],'course.pdf');
const reopened=await readStoredMarks(pdfjs,saved);
assert.equal(reopened.length,4);
const mark=reopened.find(x=>x.page===2);
assert.ok(mark);
mark.points.forEach((v,i)=>near(v,newInk.points[i]));
near(mark.width,newInk.width);
assert.ok(newInk.color.every((component,i)=>Math.abs(mark.color[i]-component)<=1));
console.log("PASS: existing Ink/Highlight paths survive crop, rotation, save and reopen");
