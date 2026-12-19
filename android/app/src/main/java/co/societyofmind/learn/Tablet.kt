package co.societyofmind.learn

import com.getcapacitor.Plugin
import com.getcapacitor.PluginCall
import com.getcapacitor.PluginMethod
import com.getcapacitor.annotation.CapacitorPlugin

@CapacitorPlugin(name = "Tablet")
class Tablet : Plugin() {
    @PluginMethod
    fun login(call: PluginCall) {
        activity.runOnUiThread {
            try {
                (activity as MainActivity).signIn()
                call.resolve()
            } catch (e: Exception) { call.reject("Open a browser to sign in.", e) }
        }
    }
}
