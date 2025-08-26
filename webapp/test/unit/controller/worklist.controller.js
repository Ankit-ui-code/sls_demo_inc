/*global QUnit*/

sap.ui.define([
	"com/demo/slsdemoinc/controller/worklist.controller"
], function (Controller) {
	"use strict";

	QUnit.module("worklist Controller");

	QUnit.test("I should test the worklist controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
