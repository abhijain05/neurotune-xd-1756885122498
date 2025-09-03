sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/core/UIComponent"
], function (Controller, UIComponent) {
  "use strict";

  /**
   * @name converted.customerregistrationview.controller.App
   * @class The main application controller.
   * @extends sap.ui.core.mvc.Controller
   */
  return Controller.extend("converted.customerregistrationview.controller.App", {
    /**
     * Called when the app controller is initialized.
     * @public
     */
    onInit: function () {
      // Log initialization message
      console.log("App controller initialized");

      // Get the router instance
      var oRouter = UIComponent.getRouterFor(this);

      // Check if the router exists
      if (oRouter) {
        // Log router initialization message
        console.log("Router found, initializing navigation");

        // Attach a handler for bypassed routes
        oRouter.attachBypassed(function (oEvent) {
          console.log("Route bypassed:", oEvent.getParameter("hash"));
        });

        // Navigate to the main view if no hash is present
        if (!window.location.hash || window.location.hash === "#") {
          // Log navigation message
          console.log("No hash found, navigating to main route");

          // Use a timeout to ensure the router is fully initialized
          setTimeout(function () {
            oRouter.navTo("main");
          }, 100);
        }
      } else {
        // Log error if router is not found
        console.error("Router not found in App controller");
      }
    }
  });
});
