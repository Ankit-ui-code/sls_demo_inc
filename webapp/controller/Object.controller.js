sap.ui.define([
	"./BaseController",
	"sap/ui/model/json/JSONModel",
	"../model/formatter"
], function (BaseController, JSONModel, formatter) {
	"use strict";

	return BaseController.extend("com.demo.slsdemoinc.controller.Object", {

		formatter: formatter,

		/* =========================================================== */
		/* lifecycle methods                                           */
		/* =========================================================== */

		/**
		 * Called when the worklist controller is instantiated.
		 * @public
		 */
		onInit: function () {
			// Model used to manipulate control states. The chosen values make sure,
			// detail page is busy indication immediately so there is no break in
			// between the busy indication for loading the view's meta data
			var iOriginalBusyDelay,
				oViewModel = new JSONModel({
					busy: true,
					delay: 0,
					"aSummaryTable": [{
						"oStep": "Step 1",
						"oUpdatedBy": "SP_DEVELOPMENT",
						"oUpdatedDate": '20-06-29',
						"oBriefDescription": "Offer Made",
						"oAttachment": "Step 2 Grievance"
					}, {
						"oStep": "Step 1",
						"oUpdatedBy": "SP_DEVELOPMENT",
						"oUpdatedDate": '20-06-29',
						"oBriefDescription": "<p>Test</p>"
					}, {
						"oStep": "Step 2",
						"oUpdatedBy": "SP_DEVELOPMENT",
						"oUpdatedDate": '20-06-29',
						"oBriefDescription": "<p>Test</p>"
					}, {
						"oStep": "Step 3",
						"oUpdatedBy": "SP_DEVELOPMENT",
						"oUpdatedDate": '20-06-29',
						"oBriefDescription": "<p>Test</p>"
					}, {
						"oStep": "Step 4",
						"oUpdatedBy": "SP_DEVELOPMENT",
						"oUpdatedDate": '20-06-29',
						"oBriefDescription": "<p>Test</p>"
					}, {
						"oStep": "Step 4",
						"oUpdatedBy": "SP_DEVELOPMENT",
						"oUpdatedDate": '20-06-29',
						"oBriefDescription": "<p>Test</p>"
					}]
				});
			this.setModel(oViewModel, "objectView");
			this.getRouter().getRoute("RouteObject").attachPatternMatched(this._onObjectMatched, this);

			// Store original busy indicator delay, so it can be restored later on
			iOriginalBusyDelay = this.getView().getBusyIndicatorDelay();
			this.setModel(oViewModel, "objectView");
			this.getOwnerComponent().getModel().metadataLoaded().then(function () {
				// Restore original busy indicator delay for the object view
				oViewModel.setProperty("/delay", iOriginalBusyDelay);
			});
		},

		/* =========================================================== */
		/* event handlers                                              */
		/* =========================================================== */

		/**
		 * Event handler when the share in JAM button has been clicked
		 * @public
		 */
		onShareInJamPress: function () {
			var oViewModel = this.getModel("objectView"),
				oShareDialog = sap.ui.getCore().createComponent({
					name: "sap.collaboration.components.fiori.sharing.dialog",
					settings: {
						object: {
							id: location.href,
							share: oViewModel.getProperty("/shareOnJamTitle")
						}
					}
				});
			oShareDialog.open();
		},

		/* =========================================================== */
		/* internal methods                                            */
		/* =========================================================== */

		/**
		 * Binds the view to the object path.
		 * @function
		 * @param {sap.ui.base.Event} oEvent pattern match event in route 'object'
		 * @private
		 */
		_onObjectMatched: function (oEvent) {
			var sObjectId = oEvent.getParameter("arguments").objectId;
			this.getModel().metadataLoaded().then(function () {
				var sObjectPath = this.getModel().createKey("Categories", {
					CategoryID: sObjectId
				});
				this._bindView("/" + sObjectPath);
			}.bind(this));
		},

		/**
		 * Binds the view to the object path.
		 * @function
		 * @param {string} sObjectPath path to the object to be bound
		 * @private
		 */
		_bindView: function (sObjectPath) {
			var oViewModel = this.getModel("objectView"),
				oDataModel = this.getModel();

			this.getView().bindElement({
				path: sObjectPath,
				events: {
					change: this._onBindingChange.bind(this),
					dataRequested: function () {
						oDataModel.metadataLoaded().then(function () {
							// Busy indicator on view should only be set if metadata is loaded,
							// otherwise there may be two busy indications next to each other on the
							// screen. This happens because route matched handler already calls '_bindView'
							// while metadata is loaded.
							oViewModel.setProperty("/busy", true);
						});
					},
					dataReceived: function () {
						oViewModel.setProperty("/busy", false);
					}
				}
			});
		},

		_onBindingChange: function () {
			var oView = this.getView(),
				oViewModel = this.getModel("objectView"),
				oElementBinding = oView.getElementBinding();

			// No data for the binding
			if (!oElementBinding.getBoundContext()) {
				this.getRouter().getTargets().display("objectNotFound");
				return;
			}

			var oResourceBundle = this.getResourceBundle(),
				oObject = oView.getBindingContext().getObject(),
				sObjectId = oObject.CategoryID,
				sObjectName = oObject.CategoryID;

			oViewModel.setProperty("/busy", false);
			// Add the object page to the flp routing history
			this.addHistoryEntry({
				title: this.getResourceBundle().getText("objectTitle") + " - " + sObjectName,
				icon: "sap-icon://enter-more",
				intent: "#Grievance_Clam_Portal-display&/Categories/" + sObjectId
			});

			oViewModel.setProperty("/saveAsTileTitle", oResourceBundle.getText("saveAsTileTitle", [sObjectName]));
			oViewModel.setProperty("/shareOnJamTitle", sObjectName);
			oViewModel.setProperty("/shareSendEmailSubject",
				oResourceBundle.getText("shareSendEmailObjectSubject", [sObjectId]));
			oViewModel.setProperty("/shareSendEmailMessage",
				oResourceBundle.getText("shareSendEmailObjectMessage", [sObjectName, sObjectId, location.href]));
		},
		handleSelect: function (oEvent) {
			var sSelectedKey = oEvent.getParameters().selectedItem.getKey();
			if (this.oRichTextEditor) {
				this.oRichTextEditor.destroy();
			}
			switch (sSelectedKey) {
			case "TinyMCE5":
				this.initRichTextEditor(true);
				break;
			default:
				this.initRichTextEditor(false);
				break;
			}
		},
		initRichTextEditor: function (bIsTinyMCE5) {
			var that = this

			sap.ui.require(["sap/ui/richtexteditor/RichTextEditor", "sap/ui/richtexteditor/library"],
				function (RTE, library) {
					var EditorType = library.EditorType;
					that.oRichTextEditor = new RTE("myRTE", {
						editorType: bIsTinyMCE5 ? EditorType.TinyMCE5 : EditorType.TinyMCE6,
						width: "100%",
						height: "600px",
						customToolbar: true,
						showGroupFont: true,
						showGroupLink: true,
						showGroupInsert: true,

						ready: function () {
							bIsTinyMCE5 ? this.addButtonGroup("styleselect").addButtonGroup("table") : this.addButtonGroup("styles").addButtonGroup(
								"table");
						}
					});

					that.getView().byId("idVerticalLayout").addContent(that.oRichTextEditor);
				});
		},
		OnAddAttachment: function (oEvent) {
			this.notificationFragment = sap.ui.xmlfragment("com.demo.slsdemoinc.view.fragments.AddAttachment", this,
				"notificationFragment");
			this.getView().addDependent(this.notificationFragment);
			this.notificationFragment.open();
		},
		onDialogAddArtClose: function (oEvent) {
			if (!this.notificationFragment) {
				this.notificationFragment = sap.ui.xmlfragment("com.demo.slsdemoinc.view.fragments.AddAttachment", this.getView()
					.getController());
			}
			this.notificationFragment.close();
			this.notificationFragment.destroy();
			delete this.notificationFragment;
		},
		// 	onDialogAddArt: function () {

		// 	var Data = this.getView().getModel('oGlobalModel').getProperty('/Objects');
		// 	var aDocumentName = sap.ui.getCore().byId("DocumentName").getValue();
		// 	var aDescribeFile = sap.ui.getCore().byId("Description").getValue();

		// 	var idContains = false;
		// 	for (var i = 0; i < Data.length; i++) {
		// 		if (id === Data[i].id) {
		// 			idContains = true;
		// 		}
		// 	}

		// 	if (id === "") {
		// 		sap.m.MessageToast.show("Don't fill the same id or name");
		// 	} else if (idContains) {
		// 		sap.m.MessageToast.show("id or name alredy exists");
		// 	} else {
		// 		Data.unshift({
		// 			aDocumentName,
		// 			aDescribeFile

		// 		})
		// 		this.getView().getModel('oGlobalModel').setProperty('/Objects', Data);
		// 		sap.m.MessageToast.show("Form Submitted Successfully!");
		// 	}
		// }
		onDialogAddArt: function () {
			var Data = this.getView().getModel('oGlobalModel').getProperty('/Objects');
			var aDocumentName = sap.ui.getCore().byId("DocumentName").getValue();
			var aDescribeFile = sap.ui.getCore().byId("Description").getValue();

			var nameExists = false;
			for (var i = 0; i < Data.length; i++) {
				if (aDocumentName === Data[i].aDocumentName) {
					nameExists = true;

				}
			}

			if (aDocumentName === "" || aDescribeFile === "") {
				sap.m.MessageToast.show("Please fill in all required fields");
			} else if (nameExists) {
				sap.m.MessageToast.show("Document name already exists");
			} else {
				Data.push({
					aDocumentName: aDocumentName,
					aDescribeFile: aDescribeFile
				});
				this.getView().getModel('oGlobalModel').setProperty('/Objects', Data);
				sap.m.MessageToast.show("Data Reflected Successfully!");
				var dialog = sap.ui.getCore().byId("Attach");
				dialog.close();
			}
		},
		onPressName: function () {
			if (!this.name) {
				this.name = sap.ui.xmlfragment(
					"com.demo.slsdemoinc.view.fragments.Claimant",
					this);
				this.getView().addDependent(this.name);
			}
			this.name.open();
		},
		onConfirmName: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			oEvent.getSource().getBinding("items").filter([]);
			if (!oSelectedItem) {
				return;
			}
			var oGlobalModel = this.getView().getModel("oGlobalModel");
			oGlobalModel.setProperty("/aGrievant/Name", oSelectedItem.getTitle());
			oGlobalModel.setProperty("/aGrievant/Id", oSelectedItem.getDescription());

		},
		onAdd: function (oEvent) {
			this.notificationFragment = sap.ui.xmlfragment("com.demo.slsdemoinc.view.fragments.Alleged", this,
				"notificationFragment");
			this.getView().addDependent(this.notificationFragment);
			this.notificationFragment.open();
		},
		onDialogAddArtClose2: function (oEvent) {
			if (!this.notificationFragment) {
				this.notificationFragment = sap.ui.xmlfragment("com.demo.slsdemoinc.view.fragments.Alleged", this.getView().getController());
			}
			this.notificationFragment.close();
			this.notificationFragment.destroy();
			delete this.notificationFragment;
		},
		// onDialogAddArt2: function () {
		// 	var oFragment = this.byId("idProductTable3");
		// 	var oNewEntry = {
		// 		ArticalClaus: "a",
		// 		ArticalTitle: "b ",
		// 		SectiuonTitle: "c",
		// 		SClausNo: " d",
		// 		SSClausNo: "e",
		// 		SSSClausNo: "f",
		// 		ClausDescription: "g"
		// 	};

		// 	var aTableData = this.getView().getModel("oGlobalModel").getProperty("/oArticleTable");

		// 	aTableData.push(oNewEntry);

		// 	this.getView().getModel("oGlobalModel").setProperty("/oArticleTable", aTableData);
		// 	oFragment.setProperty("/oArticleTable", aTableData);
		// }
		onDialogAddArt2: function () {

			var oFragment = sap.ui.getCore().byId("idProductTable3");
			var oProductsTable = this.byId("idProductsTable");
			var oGlobalModel = this.getView().getModel("oGlobalModel");
			var aSelectedIndices = oFragment.getSelectedIndices();
			var aProductsData = oGlobalModel.getProperty("/oArticleTable")||[];
			aSelectedIndices.forEach(function (iIndex) {

				var oSelectedRow = oFragment.getContextByIndex(iIndex).getObject();

				aProductsData.push(oSelectedRow);
			});

			oGlobalModel.setProperty("/oArticleTable", aProductsData);
			this.notificationFragment.close();

			// oFragment.clearSelection();
		}
		// onDialogAddArt2: function (oEvent){
		// 	var spath = oEvent.getSource().getBindingContext("oGlobalModel").getObject().sPath,
		// 	var aDetails = this.getView().getModel("oGlobalModel").getProperty(spath + "/aAddFragment");
		// 	this.getView().getModel("oGlobalModel").setProperty(sPath + '/oArticleTable', aDetails);
		// 	this.notificationFragment.close();
		// }

	});

});