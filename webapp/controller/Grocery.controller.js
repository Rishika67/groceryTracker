sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/ui/model/json/JSONModel",
  "sap/m/MessageToast"
], (Controller, JSONModel, MessageToast) => {
  "use strict";

  return Controller.extend("app.project1.controller.Grocery", {
    onInit() {

    },
    

    TogglePurchased: function(oEvent) {
      var oContext = oEvent.getSource().getBindingContext();
      var oModel = this.getView().getModel();
      var bPurchased = oContext.getProperty("Purchased");
      oContext.getModel().setProperty(oContext.getPath() + "/Purchased", !bPurchased);
      oModel.refresh();
      MessageToast.show(!bPurchased ? "Marked as Purchased " : "Marked as Not Purchased ");
    },

    onAddPress: function () {
      this.byId("addDialog").open();
    },
    onAddConfirm: function () {
      var sName = this.byId("inpName").getValue();
      var sQty = this.byId("inpQty").getValue();

      if (!sName || !sQty) {
        MessageToast.show("Please enter both item name and quantity!");
        return;
      }

      const oModel = this.getView().getModel("GroceriesModel");
      if (this._sEditPath) {
        oModel.setProperty(this._sEditPath + "/Name", sName);
        oModel.setProperty(this._sEditPath + "/Quantity", sQty);
        MessageToast.show("Item updated successfully");
        this._sEditPath = null;
      } else {
        const aGroceries = oModel.getProperty("/Groceries");
        aGroceries.push({
          Name: sName,
          Quantity: sQty,
          Purchased: false
        });

        oModel.refresh("/Groceries");
        MessageToast.show("Item added successfully!");
      }

      this.byId("addDialog").close();
      this.byId("inpName").setValue("");
      this.byId("inpQty").setValue("");
    },

    onCancelAdd: function () {
      this.byId("addDialog").close();
    },

    onDeleteItem: function (oEvent) {
      const oModel = this.getView().getModel("GroceriesModel");
      const oContext = oEvent.getSource().getBindingContext("GroceriesModel");
      const sPath = oContext.getPath();
      const aGroceries = oModel.getProperty("/Groceries");
      const iIndex = parseInt(sPath.split("/")[2]);
      aGroceries.splice(iIndex, 1);
      oModel.setProperty("/Groceries", aGroceries);
      oModel.refresh();
      sap.m.MessageToast.show("Item deleted successfully");
    },

    onEditItem: function (oEvent) {
      const oContext = oEvent.getSource().getBindingContext("GroceriesModel");
      const oData = oContext.getObject();
      this._sEditPath = oContext.getPath();
      this.byId("inpName").setValue(oData.Name);
      this.byId("inpQty").setValue(oData.Quantity);
      this.byId("addDialog").open();
    },
  });
});


