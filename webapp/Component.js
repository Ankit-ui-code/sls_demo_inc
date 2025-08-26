sap.ui.define([
	"sap/ui/core/UIComponent",
	"sap/ui/Device",
	"./model/models",
	"./controller/ErrorHandler",
	"sap/ui/model/json/JSONModel"
], function (UIComponent, Device, models, ErrorHandler, JSONModel) {
	"use strict";

	return UIComponent.extend("com.demo.slsdemoinc.Component", {

		metadata: {
			manifest: "json",
            config: {
				fullWidth: true
			}
		},

		/**
		 * The component is initialized by UI5 automatically during the startup of the app and calls the init method once.
		 * In this function, the FLP and device models are set and the router is initialized.
		 * @public
		 * @override
		 */
		init: function () {
			// call the base component's init function
			UIComponent.prototype.init.apply(this, arguments);

			// initialize the error handler with the component
			this._oErrorHandler = new ErrorHandler(this);

			// set the device model
			// this.setModel(models.createDeviceModel(), "device");
			// set the FLP model
			// this.setModel(models.createFLPModel(), "FLP");
			// var oGlobalModel = new JSONModel({
			// "aSummaryTable": [{
			// 		"oStep": "Step 1",
			// 		"oUpdatedBy": "SP_DEVELOPMENT",
			// 		"oUpdatedDate": '20-06-29',
			// 		"oBriefDescription": "Offer Made",
			// 		"oAttachment": "Step 2 Grievance"
			// 	}, {
			// 		"oStep": "Step 1",
			// 		"oUpdatedBy": "SP_DEVELOPMENT",
			// 		"oUpdatedDate": '20-06-29',
			// 		"oBriefDescription": "<p>Test</p>"
			// 	}, {
			// 		"oStep": "Step 2",
			// 		"oUpdatedBy": "SP_DEVELOPMENT",
			// 		"oUpdatedDate": '20-06-29',
			// 		"oBriefDescription": "<p>Test</p>"
			// 	}, {
			// 		"oStep": "Step 3",
			// 		"oUpdatedBy": "SP_DEVELOPMENT",
			// 		"oUpdatedDate": '20-06-29',
			// 		"oBriefDescription": "<p>Test</p>"
			// 	}, {
			// 		"oStep": "Step 4",
			// 		"oUpdatedBy": "SP_DEVELOPMENT",
			// 		"oUpdatedDate": '20-06-29',
			// 		"oBriefDescription": "<p>Test</p>"
			// 	}, {
			// 		"oStep": "Step 4",
			// 		"oUpdatedBy": "SP_DEVELOPMENT",
			// 		"oUpdatedDate": '20-06-29',
			// 		"oBriefDescription": "<p>Test</p>"
			// 	}]
			// this.setModel(oGlobalModel, "oGlobalModel");
			// create the views based on the url/hash
			this.getRouter().initialize();
			var oGlobalModel = new JSONModel({

				"Objects": [{
					"aDocumentName": "Test.pdf",
					"aDescribeFile": "Test"

				}],
				"oCompanyResponse": {
					aComResp: "Settled",
					aRespondedName: "Allen Jones",
					aComResDate: "Wed Feb 14 2024 18:05:21 GMT+0530 (India Standard Time)",
					aSubReTo: "Jim Smith"
				},
				"aGrievantData": [{
					"Name": "Isaac Price",
					"Id": "126242"
				}, {
					"Name": "Elizabeth Jenkins",
					"Id": "220371"
				}, {
					"Name": "James Ramirez",
					"Id": "890804"
				}, {
					"Name": "Deniel Reed",
					"Id": "763586"
				}, {
					"Name": "Michael Ward",
					"Id": "856882"
				}],
				"aGrievant": {
					"Name": "",
					"Id": "",
					"clamcreated": "Matt Johnson"
				},
				"aAddFragment": [{
					"articalNo": "27.0",
					"aRticaltIttel": "HANDLING OF CLAIMS AND GRIEVANCES",
					"sEectionNo": "1.0",
					"sEctiontIttle": "Representation",
					"sUbClauseNo": "A",
					"cLauseDescription": "The SMART-TD shall have the exclusive right to represent all Trainmen in Company level grievance, claim and disciplinary proceedings arising from this Agreement."
				}, {
					"articalNo": "27.0",
					"aRticaltIttel": "HANDLING OF CLAIMS AND GRIEVANCES",
					"sEectionNo": "1.0",
					"sEctiontIttle": "Representation",
					"sUbClauseNo": "B",
					"cLauseDescription": "The General Committee of Adjustment, SMART-TD, will represent all Trainmen in the making of contracts, rates, rules, working agreements and interpretations thereof."
				}, {
					"articalNo": "27.0",
					"aRticaltIttel": "HANDLING OF CLAIMS AND GRIEVANCES",
					"sEectionNo": "1.0",
					"sEctiontIttle": "Representation",
					"sUbClauseNo": "C",
					"cLauseDescription": "All disputes involving Trainmen shall be handled in accordance with the provisions of this Agreement as interpreted by the SMART-TD General Chairperson and the Company."
				}, {
					"articalNo": "27.0",
					"aRticaltIttel": "HANDLING OF CLAIMS AND GRIEVANCES",
					"sEectionNo": "1.0",
					"sEctiontIttle": "Representation",
					"sUbClauseNo": "D",
					"cLauseDescription": "The Company shall not deal with a representative of any other organization concerning an interpretation or change of any rule, benefit or working condition subject of this Agreement."

				}],
				"oArticleTable": [{
					"ArticalClaus": "",
					"ArticalTitle": "",
					"SectiuonTitle": "",
					"SClausNo": "",
					"SSClausNo": "",
					"SSSClausNo": "",
					"ClausDescription": ""
				}],
			});
			this.setModel(oGlobalModel, "oGlobalModel");
			this.setModel(models.createDeviceModel(), "device");
		},

		/**
		 * The component is destroyed by UI5 automatically.
		 * In this method, the ErrorHandler is destroyed.
		 * @public
		 * @override
		 */
		destroy: function () {
			this._oErrorHandler.destroy();
			// call the base component's destroy function
			UIComponent.prototype.destroy.apply(this, arguments);
		},

		/**
		 * This method can be called to determine whether the sapUiSizeCompact or sapUiSizeCozy
		 * design mode class should be set, which influences the size appearance of some controls.
		 * @public
		 * @return {string} css class, either 'sapUiSizeCompact' or 'sapUiSizeCozy' - or an empty string if no css class should be set
		 */
		getContentDensityClass: function () {
			if (this._sContentDensityClass === undefined) {
				// check whether FLP has already set the content density class; do nothing in this case
				// eslint-disable-next-line sap-no-proprietary-browser-api
				if (document.body.classList.contains("sapUiSizeCozy") || document.body.classList.contains("sapUiSizeCompact")) {
					this._sContentDensityClass = "";
				} else if (!Device.support.touch) { // apply "compact" mode if touch is not supported
					this._sContentDensityClass = "sapUiSizeCompact";
				} else {
					// "cozy" in case of touch support; default for most sap.m controls, but needed for desktop-first controls like sap.ui.table.Table
					this._sContentDensityClass = "sapUiSizeCozy";
				}
			}
			return this._sContentDensityClass;
		}

	});

});