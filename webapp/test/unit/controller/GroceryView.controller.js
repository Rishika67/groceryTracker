/*global QUnit*/

sap.ui.define([
	"app/project1/controller/GroceryView.controller"
], function (Controller) {
	"use strict";

	QUnit.module("GroceryView Controller");

	QUnit.test("I should test the GroceryView controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
