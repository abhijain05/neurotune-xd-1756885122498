sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast",
  "sap/m/MessageBox",
  "sap/m/MessagePopover",
  "sap/m/MessageItem",
  "sap/ui/core/library",
  "sap/ui/core/UIComponent",
  "sap/ui/model/Filter",
  "sap/ui/model/FilterOperator",
  "sap/ui/core/util/Export",
  "sap/ui/core/util/ExportTypeCSV"
], function (Controller, JSONModel, MessageToast, MessageBox, MessagePopover, MessageItem, coreLibrary, UIComponent, Filter, FilterOperator, Export, ExportTypeCSV) {
  "use strict";

  // Shortcut for sap.ui.core.MessageType
  var MessageType = coreLibrary.MessageType;

  /**
   * @name converted.customerregistrationview.controller.CustomerRegistrationView
   * @class Controller for the customer registration view.
   * @extends sap.ui.core.mvc.Controller
   */
  return Controller.extend("converted.customerregistrationview.controller.CustomerRegistrationView", {
    /**
     * Called when the view is initialized.
     * @public
     */
    onInit: function () {
      // Load customer data from mock data
      var oCustomerModel = new JSONModel();
      oCustomerModel.loadData("model/mockData/customers.json");
      this.getView().setModel(oCustomerModel, "customer");

      // Initialize a default data object in the model
      oCustomerModel.setData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        companyName: "",
        jobTitle: "",
        address: "",
        terms: false
      }, true);

      // Initialize message model for MessageArea/MessagePopover
      var oMessageModel = new JSONModel({
        messages: [
          {
            type: MessageType.Information,
            title: "System Information",
            description: "Application converted successfully, Use AI optimize for better result",
            subtitle: "Conversion complete",
            counter: 1
          }
        ]
      });
      this.getView().setModel(oMessageModel, "messages");
    },

    /**
     * Handles the form submission.
     * @public
     */
    onSubmit: function () {
      var oModel = this.getView().getModel("customer");
      var oData = oModel.getData();

      // Validate email format
      var emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      if (!emailRegex.test(oData.email)) {
        MessageBox.error("Please enter a valid email address.");
        return;
      }

      // Validate terms and conditions
      if (!oData.terms) {
        MessageBox.error("Please accept the Terms and Conditions.");
        return;
      }

      // Simulate successful submission
      MessageToast.show("Customer Registered Successfully!");

      // Clear the form after submission
      oModel.setData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        companyName: "",
        jobTitle: "",
        address: "",
        terms: false
      }, true); // Use merge: true to preserve existing model data
    },

     /**
     * Exports the data to a CSV file.
     * @public
     */
    onExportToCSV: function() {
      var oModel = this.getView().getModel("customer");
      var aData = oModel.getProperty("/customers");

      if (!aData || aData.length === 0) {
        MessageToast.show("No data to export.");
        return;
      }

      var sCsvContent = this._convertToCSV(aData);
      var oBlob = new Blob([sCsvContent], { type: 'text/csv' });
      var sUrl = URL.createObjectURL(oBlob);
      var oLink = document.createElement('a');
      oLink.href = sUrl;
      oLink.download = 'customer_data.csv';
      oLink.click();
      URL.revokeObjectURL(sUrl);
    },

    /**
     * Converts the given data array to a CSV formatted string.
     * @private
     * @param {array} aData The data array to convert.
     * @returns {string} The CSV formatted string.
     */
    _convertToCSV: function(aData) {
      if (!aData || aData.length === 0) return '';
      var aHeaders = Object.keys(aData[0]);
      var sCsv = aHeaders.join(',') + '\n';
      aData.forEach(function(row) {
        var aValues = aHeaders.map(function(header) {
          return '"' + (row[header] || '').toString().replace(/"/g, '""') + '"';
        });
        sCsv += aValues.join(',') + '\n';
      });
      return sCsv;
    },

    /**
     * Filters the customer table based on the search query.
     * @param {sap.ui.base.Event} oEvent The search event.
     * @public
     */
    onSearch: function (oEvent) {
      var sQuery = oEvent.getParameter("newValue") || oEvent.getParameter("query");
      var oTable = this.byId("customerTable");
      var oBinding = oTable.getBinding("items");

      if (sQuery) {
        var aFilters = [
          new Filter({
            filters: [
              new Filter("firstName", FilterOperator.Contains, sQuery),
              new Filter("lastName", FilterOperator.Contains, sQuery),
              new Filter("email", FilterOperator.Contains, sQuery)
            ],
            and: false
          })
        ];
        oBinding.filter(aFilters);
      } else {
        oBinding.filter([]);
      }
    },

    /**
     * Opens a message popover to display system messages.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    handleMessagePopoverPress: function (oEvent) {
      if (!this._messagePopover) {
        this._messagePopover = new MessagePopover({
          items: {
            path: "messages>/messages",
            template: new MessageItem({
              type: "{messages>type}",
              title: "{messages>title}",
              description: "{messages>description}",
              subtitle: "{messages>subtitle}",
              counter: "{messages>counter}"
            })
          }
        });
        this.getView().byId("messagePopoverBtn").addDependent(this._messagePopover);
      }
      this._messagePopover.toggle(oEvent.getSource());
    },

      /**
       * Navigates to the SecondView.
       * @param {sap.ui.base.Event} oEvent The event object.
       * @public
       */
    onNextPress: function (oEvent) {
      var oRouter = UIComponent.getRouterFor(this);
      oRouter.navTo("second");
    },

    /**
     * Navigates back to the main view.
     * @param {sap.ui.base.Event} oEvent The event object.
     * @public
     */
    onBackPress: function (oEvent) {
      var oRouter = UIComponent.getRouterFor(this);
      oRouter.navTo("main");
    },

    /**
     * Example of creating an sap.m.Table.
     * You can adapt this to dynamically generate columns based on your specific data structure.
     * @param {sap.ui.base.Event} oEvent - The press event of the "Show Table" button.
     */
     onShowTable: function (oEvent) {
      // Create a JSON model with sample data
      var oModel = new JSONModel({
        "items": [
          { "name": "Product A", "price": 10.99, "quantity": 5 },
          { "name": "Product B", "price": 20.49, "quantity": 3 },
          { "name": "Product C", "price": 5.79, "quantity": 10 }
        ]
      });

      // Set the model on the view
      this.getView().setModel(oModel, "products");

      // Get the table control from the view
      var oTable = new sap.m.Table({
        id: "productTable",
        inset: false,
        headerText: "Products",
        columns: [
          new sap.m.Column({
            header: new sap.m.Text({ text: "Name" })
          }),
          new sap.m.Column({
            header: new sap.m.Text({ text: "Price" })
          }),
          new sap.m.Column({
            header: new sap.m.Text({ text: "Quantity" })
          })
        ],
        items: {
          path: "products>/items",
          template: new sap.m.ColumnListItem({
            cells: [
              new sap.m.Text({ text: "{products>name}" }),
              new sap.m.Text({ text: "{products>price}" }),
              new sap.m.Text({ text: "{products>quantity}" })
            ]
          })
        }
      });

      // Add the table to the view's content
      this.getView().byId("formContainer").addContent(oTable);
    }
  });
});
