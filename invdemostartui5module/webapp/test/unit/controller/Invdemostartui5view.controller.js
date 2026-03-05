/*global QUnit*/

sap.ui.define([
	"comsapsbpaworkshop/invdemostartui5module/controller/Invdemostartui5view.controller"
], function (Controller) {
	"use strict";

	QUnit.module("Invdemostartui5view Controller");

	QUnit.test("I should test the Invdemostartui5view controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
