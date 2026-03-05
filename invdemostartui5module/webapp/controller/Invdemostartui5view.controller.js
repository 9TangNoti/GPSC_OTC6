sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/ui/model/json/JSONModel",
    "sap/ui/model/BindingMode",
    "sap/m/MessageToast"
  ],
  /**
   * @param {typeof sap.ui.core.mvc.Controller} Controller
   * @param {typeof sap.ui.model.json.JSONModel} JSONModel
   * @param {typeof sap.ui.model.BindingMode} BindingMode
   * @param {typeof sap.m.MessageToast} MessageToast
   */
  function (Controller, JSONModel, BindingMode, MessageToast) {
    "use strict";

    return Controller.extend(
      "com.sap.sbpa.workshop.invdemostartui5module.controller.Invdemostartui5view",
      {
        onInit: function () {
          this.getView().setModel(
            new JSONModel({
              initialContext: JSON.stringify(
                { someProperty: "some value" },
                null,
                4
              ),
              apiResponse: "",
            })
          );

          // Initialize custom models
          this.initialCustomModel();
        },

        /**
         * Initialize all custom named models used in the View
         */
        initialCustomModel: function () {
          const oView = this.getView();

          // Create named models with TwoWay binding
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "HDModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "ReqTyDDModel");

          // Mockup data for Request Type dropdown
          oView.getModel("ReqTyDDModel").setProperty("/results", [
            { Key: "INV01", Description: "แบบฟอร์มสินค้า" },
            { Key: "INV02", Description: "แบบฟอร์มบริการ" },
          ]);

          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "BankTyDDModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "GLAcctTyDDModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "ReconTyDDModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "TaxCatDDModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "DetChangeDDModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "DraftListModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "ActionPersonModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "ActionMasterModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "BankAccListModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "BalanceSheetListModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "GLAccBlockListModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "GLAccChangeListModel");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "GlAccountMaster");
          oView.setModel(new JSONModel().setDefaultBindingMode(BindingMode.TwoWay), "documents");

          // Initialize list models with empty results
          oView.getModel("BankAccListModel").setProperty("/results", []);
          oView.getModel("BalanceSheetListModel").setProperty("/results", []);
          oView.getModel("GLAccBlockListModel").setProperty("/results", []);
          oView.getModel("GLAccChangeListModel").setProperty("/results", []);
          oView.getModel("GlAccountMaster").setProperty("/results", []);

          // Initialize documents model
          oView.getModel("documents").setProperty("/items", []);
          oView.getModel("documents").setProperty("/countingItems", 0);
          oView.getModel("documents").setProperty("/uploadBtn", true);
          oView.getModel("documents").setProperty("/deleteBtn", true);
          oView.getModel("documents").setProperty("/fileTypes", ["pdf", "doc", "docx", "xls", "xlsx", "png", "jpg", "jpeg"]);
          oView.getModel("documents").setProperty("/maxFileSize", 10);

          // Initialize HDModel default properties
          const oHDModel = oView.getModel("HDModel");
          oHDModel.setProperty("/CreateOn", new Date().toLocaleDateString("en-GB").split("/").join("."));
          oHDModel.setProperty("/EffectiveDate", new Date());
          oHDModel.setProperty("/CostElementValidFrom", new Date());
          oHDModel.setProperty("/SectionVisible", true);
          oHDModel.setProperty("/onNew", false);
          oHDModel.setProperty("/Status", "Initial");
          oHDModel.setProperty("/RequestId", "");
          oHDModel.setProperty("/TypeDoc", "");
          oHDModel.setProperty("/ComCode", "");
          oHDModel.setProperty("/PayCondition", "");
          oHDModel.setProperty("/BillDate", null);
          oHDModel.setProperty("/DueDate", null);
          oHDModel.setProperty("/DocDate", null);
          oHDModel.setProperty("/ReqTyDDKey", "");
          oHDModel.setProperty("/ReqTyDDValue", "");
          oHDModel.setProperty("/RequestDescription", "");
          oHDModel.setProperty("/DocHeaderText", "");
          oHDModel.setProperty("/Comment", "");
          oHDModel.setProperty("/DraftState", true);
          oHDModel.setProperty("/HistoryState", false);
          oHDModel.setProperty("/HeaderStateStart", true);
          oHDModel.setProperty("/HeaderStateSendBack", false);
          oHDModel.setProperty("/AddButtonVisible", true);
          oHDModel.setProperty("/EditButtonVisible", true);
          oHDModel.setProperty("/DeleteButtonVisible", true);
          oHDModel.setProperty("/BankHouseEditable", false);
          oHDModel.setProperty("/BSPLEditable", false);
          oHDModel.setProperty("/InventoryTitle", "Warehouse Stock");
          oHDModel.setProperty("/isProductVisible", false);
          oHDModel.setProperty("/isServiceVisible", false);
        },

        /**
         * Event handler for Request Type ComboBox change
         * Updates the Inventory SubSection title dynamically
         */
        onChangeRequestType: function (oEvent) {
          var oSelectedItem = oEvent.getSource().getSelectedItem();
          var oHDModel = this.getView().getModel("HDModel");

          if (oSelectedItem) {
            var sKey = oSelectedItem.getKey();
            var sText = oSelectedItem.getText();

            oHDModel.setProperty("/ReqTyDDKey", sKey);
            oHDModel.setProperty("/ReqTyDDValue", sText);
            oHDModel.setProperty("/InventoryTitle", sText);

            // Handle visibility flags
            oHDModel.setProperty("/isProductVisible", sKey === "INV01");
            oHDModel.setProperty("/isServiceVisible", sKey === "INV02");
          } else {
            oHDModel.setProperty("/ReqTyDDKey", "");
            oHDModel.setProperty("/ReqTyDDValue", "");
            oHDModel.setProperty("/InventoryTitle", "Warehouse Stock");
            oHDModel.setProperty("/isProductVisible", false);
            oHDModel.setProperty("/isServiceVisible", false);
          }
        },

        startWorkflowInstance: function () {
          var model = this.getView().getModel();
          var definitionId = "workflowid";
          var initialContext = model.getProperty("/initialContext");

          var data = {
            definitionId: definitionId,
            context: JSON.parse(initialContext),
          };

          $.ajax({
            url: this._getWorkflowRuntimeBaseURL() + "/workflow-instances",
            method: "POST",
            async: false,
            contentType: "application/json",
            headers: {
              "X-CSRF-Token": this._fetchToken(),
            },
            data: JSON.stringify(data),
            success: function (result, xhr, data) {
              model.setProperty(
                "/apiResponse",
                JSON.stringify(result, null, 4)
              );
            },
            error: function (request, status, error) {
              var response = JSON.parse(request.responseText);
              model.setProperty(
                "/apiResponse",
                JSON.stringify(response, null, 4)
              );
            },
          });
        },

        _fetchToken: function () {
          var fetchedToken;

          jQuery.ajax({
            url: this._getWorkflowRuntimeBaseURL() + "/xsrf-token",
            method: "GET",
            async: false,
            headers: {
              "X-CSRF-Token": "Fetch",
            },
            success(result, xhr, data) {
              fetchedToken = data.getResponseHeader("X-CSRF-Token");
            },
          });
          return fetchedToken;
        },

        _getWorkflowRuntimeBaseURL: function () {
          var appId = this.getOwnerComponent().getManifestEntry("/sap.app/id");
          var appPath = appId.replaceAll(".", "/");
          var appModulePath = jQuery.sap.getModulePath(appPath);

          return appModulePath + "/bpmworkflowruntime/v1";
        },

        onEditPress: function () {
          MessageToast.show("Edit button pressed!");
        },

        onDeletePress: function () {
          MessageToast.show("Delete button pressed!");
        }
      }
    );
  }
);
