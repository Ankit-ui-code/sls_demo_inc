sap.ui.define([
	"./BaseController",
	"sap/ui/model/json/JSONModel",
	"../model/formatter",
	"sap/ui/model/Filter",
	"sap/ui/model/FilterOperator"
], function (BaseController, JSONModel, formatter, Filter, FilterOperator) {
	"use strict";

	return BaseController.extend("com.demo.slsdemoinc.controller.worklist", {

		formatter: formatter,

		/* =========================================================== */
		/* lifecycle methods                                           */
		/* =========================================================== */

		/**
		 * Called when the worklist controller is instantiated.n
		 * @public
		 */
		onInit: function () {
			var oViewModel,
				iOriginalBusyDelay,
				oTable = this.byId("table");

			// Put down worklist table's original value for busy indicator delay,
			// so it can be restored later on. Busy handling on the table is
			// taken care of by the table itself.
			iOriginalBusyDelay = oTable.getBusyIndicatorDelay();
			// keeps the search state
			this._aTableSearchState = [];

			// Model used to manipulate control states
			oViewModel = new JSONModel({
				worklistTableTitle: this.getResourceBundle().getText("worklistTableTitle"),
				saveAsTileTitle: this.getResourceBundle().getText("saveAsTileTitle", this.getResourceBundle().getText("worklistViewTitle")),
				shareOnJamTitle: this.getResourceBundle().getText("worklistTitle"),
				shareSendEmailSubject: this.getResourceBundle().getText("shareSendEmailWorklistSubject"),
				shareSendEmailMessage: this.getResourceBundle().getText("shareSendEmailWorklistMessage", [location.href]),
				tableNoDataText: this.getResourceBundle().getText("tableNoDataText"),
				tableBusyDelay: 0,
				"GrievanceTable": [{
					"RefNo": "GTW-UTU-2009-00044",
					"OrgFileNo": "FL08-D-1008",
					"Country": "United States",
					"Property": "Grand Trunk Western Railroad",
					"Craft": "United Transportation Union",
					"CurentStep": "Step 1 Response",
					"Ops": "Yes",
					"ClamDate": "17-11-2009",
					"DateoFDLet": "24-04-2008",
					"ProvinceSt": "Michigan",
					"EmpName": "Issac Price",
					"EmpId": "126242",
					"Initiator": "Michael Anderson",
					"AssToRole": "Local Chairman",
					"Holder": "Natalie Jones",
					"Status": "Withdrawn",
					"Subject": "Termination of Seniority",
					"Article": "",
					"Conference": "17-11-2009"
				}, {
					"RefNo": "GTW-UTU-2009-00044",
					"OrgFileNo": "FL08-D-1008",
					"Country": "United States",
					"Property": "Grand Trunk Western Railroad",
					"Craft": "United Transportation Union",
					"CurentStep": "Step 1 Response",
					"Ops": "Yes",
					"ClamDate": "17-11-2009",
					"DateoFDLet": "24-04-2008",
					"ProvinceSt": "Michigan",
					"EmpName": "Issac Price",
					"EmpId": "126242",
					"Initiator": "Michael Anderson",
					"AssToRole": "Local Chairman",
					"Holder": "Natalie Jones",
					"Status": "Withdrawn",
					"Subject": "Termination of Seniority",
					"Article": "",
					"Conference": "17-11-2009"
				}, {
					"RefNo": "GTW-UTU-2009-00044",
					"OrgFileNo": "20180311",
					"Country": "United States",
					"Property": "Grand Trunk Western Railroad",
					"Craft": "United Transportation Union",
					"CurentStep": "Step 2 Response",
					"Ops": "Yes",
					"ClamDate": "21-04-2009",
					"DateoFDLet": "11-03-2018",
					"ProvinceSt": "Michigan",
					"EmpName": "Elizabeth jenkins",
					"EmpId": "220371",
					"Initiator": "Matt Johnson",
					"AssToRole": "General Chair/Regional Rep",
					"Holder": "Daisy Cook",
					"Status": "Closed at Conference",
					"Subject": "Guarantees",
					"Article": "0.483333333333",
					"Conference": "14-06-2019"
				}, {
					"RefNo": "GTW-UTU-2015-00060",
					"OrgFileNo": "46422141",
					"Country": "United States",
					"Property": "Grand Trunk Western Railroad",
					"Craft": "United Transportation Union",
					"CurentStep": "Post Conf Response",
					"Ops": "Yes",
					"ClamDate": "23-03-2022",
					"DateoFDLet": "20-02-2022",
					"ProvinceSt": "Michigan",
					"EmpName": "James Ramirez",
					"EmpId": "890804",
					"Initiator": "Natalie Thomas",
					"AssToRole": "Local Chairman",
					"Holder": "Serenity Anderson",
					"Status": "Settled",
					"Subject": "Bereavement Leave",
					"Article": "",
					"Conference": ""
				}, {
					"RefNo": "GTW-UTU-2023-00015",
					"OrgFileNo": "66224285",
					"Country": "United States",
					"Property": "Grand Trunk Western Railroad",
					"Craft": "United Transportation Union",
					"CurentStep": "Step 1 Response",
					"Ops": "Yes",
					"ClamDate": "17-11-2009",
					"DateoFDLet": "24-04-2008",
					"ProvinceSt": "Michigan",
					"EmpName": "Issac Price",
					"EmpId": "126242",
					"Initiator": "Michael Anderson",
					"AssToRole": "Local Chairman",
					"Holder": "Natalie Jones",
					"Status": "Settled",
					"Subject": "Termination of Seniority",
					"Article": "",
					"Conference": "17-11-2009"
				}, {
					"RefNo": "GTW-UTU-2023-00017",
					"OrgFileNo": "9378309",
					"Country": "United States",
					"Property": "Grand Trunk Western Railroad",
					"Craft": "United Transportation Union",
					"CurentStep": "Step 1 Response",
					"Ops": "Yes",
					"ClamDate": "17-11-2009",
					"DateoFDLet": "24-04-2008",
					"ProvinceSt": "Michigan",
					"EmpName": "Issac Price",
					"EmpId": "126242",
					"Initiator": "Michael Anderson",
					"AssToRole": "Local Chairman",
					"Holder": "Natalie Jones",
					"Status": "New",
					"Subject": "Termination of Seniority",
					"Article": "",
					"Conference": "17-11-2009"
				}],
				"filterOrignFileNo": [{
					"no": "FL08-D-1008"
				}, {
					"no": "20180311"
				}, {
					"no": "46422141"
				}, {
					"no": "66224285"
				}, {
					"no": "9378309"
				}],
				"filterProperty": [{
					"property": "Grand Trunk Western Railroad"
				}],
				"Date": [{
					"filterDate": "17-11-2009"
				}, {
					"filterDate": "17-11-2009"
				}, {
					"filterDate": "21-04-2018"
				}, {
					"filterDate": "23-03-2022"
				}, {
					"filterDate": "17-11-2009"
				}, {
					"filterDate": "17-11-2009"
				}],
				"EmpId": [{
					"Id": "126242"
				}, {
					"Id": "220371"
				}, {
					"Id": "890804"
				}, {
					"Id": "126242"
				}],
				"EmpName": [{
					"Nam": "Issac Price"
				}, {
					"Nam": "Elizabeth Jenkins"
				}, {
					"Nam": "James Ramirez"
				}, {
					"Nam": "Daniel Reed"
				}],
				"Status": [{
					"sta": "Withdrawn"
				}, {
					"sta": "Closed at Conference"
				}, {
					"sta": "Settled"
				}, {
					"sta": "New"
				}],

			});
			this.setModel(oViewModel, "worklistView");

			// Make sure, busy indication is showing immediately so there is no
			// break after the busy indication for loading the view's meta data is
			// ended (see promise 'oWhenMetadataIsLoaded' in AppController)
			// oTable.attachEventOnce("updateFinished", function(){
			// 	// Restore original busy indicator delay for worklist's table
			// 	oViewModel.setProperty("/tableBusyDelay", iOriginalBusyDelay);
			// });
			// Add the worklist page to the flp routing history
			this.addHistoryEntry({
				title: this.getResourceBundle().getText("worklistViewTitle"),
				icon: "sap-icon://table-view",
				intent: "#Grievance_Clam_Portal-display"
			}, true);
		},

		/* =========================================================== */
		/* event handlers                                              */
		/* =========================================================== */

		/**
		 * Triggered by the table's 'updateFinished' event: after new table
		 * data is available, this handler method updates the table counter.
		 * This should only happen if the update was successful, which is
		 * why this handler is attached to 'updateFinished' and not to the
		 * table's list binding's 'dataReceived' method.
		 * @param {sap.ui.base.Event} oEvent the update finished event
		 * @public
		 */
		onUpdateFinished: function (oEvent) {
			// update the worklist's object counter after the table update
			var sTitle,
				oTable = oEvent.getSource(),
				iTotalItems = oEvent.getParameter("total");
			// only update the counter if the length is final and
			// the table is not empty
			if (iTotalItems && oTable.getBinding("items").isLengthFinal()) {
				sTitle = this.getResourceBundle().getText("worklistTableTitleCount", [iTotalItems]);
			} else {
				sTitle = this.getResourceBundle().getText("worklistTableTitle");
			}
			this.getModel("worklistView").setProperty("/worklistTableTitle", sTitle);
		},

		/**
		 * Event handler when a table item gets pressed
		 * @param {sap.ui.base.Event} oEvent the table selectionChange event
		 * @public
		 */
		onPress: function (oEvent) {
			// The source is the list item that got pressed
			this._showObject(oEvent.getSource());
		},

		/**
		 * Event handler when the share in JAM button has been clicked
		 * @public
		 */
		onShareInJamPress: function () {
			var oViewModel = this.getModel("worklistView"),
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

		onSearch: function (oEvent) {
			if (oEvent.getParameters().refreshButtonPressed) {
				// Search field's 'refresh' button has been pressed.
				// This is visible if you select any master list item.
				// In this case no new search is triggered, we only
				// refresh the list binding.
				this.onRefresh();
			} else {
				var aTableSearchState = [];
				var sQuery = oEvent.getParameter("query");

				if (sQuery && sQuery.length > 0) {
					aTableSearchState = [new Filter("CategoryID", FilterOperator.EQ, sQuery)];
				}
				this._applySearch(aTableSearchState);
			}

		},

		/**
		 * Event handler for refresh event. Keeps filter, sort
		 * and group settings and refreshes the list binding.
		 * @public
		 */
		onRefresh: function () {
			var oTable = this.byId("table");
			oTable.getBinding("items").refresh();
		},

		/* =========================================================== */
		/* internal methods                                            */
		/* =========================================================== */

		/**
		 * Shows the selected item on the object page
		 * On phones a additional history entry is created
		 * @param {sap.m.ObjectListItem} oItem selected Item
		 * @private
		 */
		_showObject: function (oItem) {
			this.getRouter().navTo("RouteObject", {
                objectId: "123"
            });
		},

		/**
		 * Internal helper method to apply both filter and search state together on the list binding
		 * @param {sap.ui.model.Filter[]} aTableSearchState An array of filters for the search
		 * @private
		 */
		_applySearch: function (aTableSearchState) {
			var oTable = this.byId("table"),
				oViewModel = this.getModel("worklistView");
			oTable.getBinding("items").filter(aTableSearchState, "Application");
			// changes the noDataText of the list in case there are no filter results
			if (aTableSearchState.length !== 0) {
				oViewModel.setProperty("/tableNoDataText", this.getResourceBundle().getText("worklistNoDataWithSearchText"));
			}
		},
		handleValueHelpFileNo: function (oEvent) {
			if (!this.file) {
				this.file = sap.ui.xmlfragment(
					"com.demo.slsdemoinc.view.fragments.FilterOrignFile",
					this);
				this.getView().addDependent(this.file);
			}
			this.file.open();
		},
		onConfirmClamRef: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if (oSelectedItem) {
				this.getView().getModel("worklistView").setProperty("/no", oSelectedItem.getTitle());
			}
		},
		handleValueHelpProperty: function (oEvent) {
			if (!this.Propert) {
				this.Propert = sap.ui.xmlfragment(
					"com.demo.slsdemoinc.view.fragments.FilterProperty",
					this);
				this.getView().addDependent(this.Propert);
			}
			this.Propert.open();
		},
		onConfirmproperty: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if (oSelectedItem) {
				this.getView().getModel("worklistView").setProperty("/property", oSelectedItem.getTitle());
			}
		},
		handleValueHelpId: function (oEvent) {
			if (!this.EmpId) {
				this.EmpId = sap.ui.xmlfragment(
					"com.demo.slsdemoinc.view.fragments.FilterEmpId",
					this);
				this.getView().addDependent(this.EmpId);
			}
			this.EmpId.open();
		},
		onConfirmEmpId: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if (oSelectedItem) {
				this.getView().getModel("worklistView").setProperty("/FilterEID", oSelectedItem.getTitle());
			}
		},
		handleValueHelpNam: function (oEvent) {
			if (!this.EmpNam) {
				this.EmpNam = sap.ui.xmlfragment(
					"com.demo.slsdemoinc.view.fragments.FilterEmpName",
					this);
				this.getView().addDependent(this.EmpNam);
			}
			this.EmpNam.open();
		},
		onConfirmEmpNam: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if (oSelectedItem) {
				this.getView().getModel("worklistView").setProperty("/FilterEmpNam", oSelectedItem.getTitle());
			}
		},
		handleValueHelpStatus: function (oEvent) {
			if (!this.EmpSta) {
				this.EmpSta = sap.ui.xmlfragment(
					"com.demo.slsdemoinc.view.fragments.FilterStatus",
					this);
				this.getView().addDependent(this.EmpSta);
			}
			this.EmpSta.open();
		},
		onConfirmStatus: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if (oSelectedItem) {
				this.getView().getModel("worklistView").setProperty("/Filterstatus", oSelectedItem.getTitle());
			}
		},
		handleValueHelpHolder: function (oEvent) {
			if (!this.Holder) {
				this.Holder = sap.ui.xmlfragment(
					"com.demo.slsdemoinc.view.fragments.FilterHolder",
					this);
				this.getView().addDependent(this.Holder);
			}
			this.Holder.open();
		},
		onConfirmHolder: function (oEvent) {
			var oSelectedItem = oEvent.getParameter("selectedItem");
			if (oSelectedItem) {
				this.getView().getModel("worklistView").setProperty("/FilterHolder", oSelectedItem.getTitle());
			}
		},

		onFilterSearch: function (oEvent) {
			var filters = [],
				oViewModel = this.getView().getModel("worklistView"),

				FileNo = oViewModel.getProperty("/no");
			var Prop = oViewModel.getProperty("/property");
			var date = oViewModel.getProperty("/filterDate");
			var ClamRefNo = oViewModel.getProperty("/filterClamNo");
			var Sub = oViewModel.getProperty("/filterSub");
			var EmpId = oViewModel.getProperty("/FilterEID");
			var EmpNam = oViewModel.getProperty("/FilterEmpNam");
			var Empsta = oViewModel.getProperty("/Filterstatus");
			var Holder = oViewModel.getProperty("/FilterHolder");

			if (FileNo) {
				var filter = new Filter("OrgFileNo", FilterOperator.Contains, FileNo);
				filters.push(filter);
			}
			if (Prop) {
				var filter = new Filter("Property", FilterOperator.Contains, Prop);
				filters.push(filter);
			}
			if (date) {
				var filter = new Filter("ClamDate", FilterOperator.Contains, date);
				filters.push(filter);
			}
			if (ClamRefNo) {
				var filter = new Filter("RefNo", FilterOperator.Contains, ClamRefNo);
				filters.push(filter);
			}
			if (Sub) {
				var filter = new Filter("Subject", FilterOperator.Contains, Sub);
				filters.push(filter);
			}
			if (EmpId) {
				var filter = new Filter("EmpId", FilterOperator.Contains, EmpId);
				filters.push(filter);
			}
			if (EmpNam) {
				var filter = new Filter("EmpName", FilterOperator.Contains, EmpNam);
				filters.push(filter);
			}
			if (Empsta) {
				var filter = new Filter("Status", FilterOperator.Contains, Empsta);
				filters.push(filter);
			}
			if (Holder) {
				var filter = new Filter("Holder", FilterOperator.Contains, Holder);
				filters.push(filter);
			}

			var list = this.getView().byId("table");
			var oBinding = list.getBinding("rows");

			oBinding.filter(filters)
		},
		clearAllFilter: function (oEvent) {

			var oViewModel = this.getView().getModel("worklistView");
			oViewModel.setProperty("/no", "");
			oViewModel.setProperty("/property", "");
			oViewModel.setProperty("/filterDate", "");
			oViewModel.setProperty("/filterClamNo", "");
			oViewModel.setProperty("/filterSub", "");
			oViewModel.setProperty("/FilterEID", "");
			oViewModel.setProperty("/FilterEmpNam", "");
			oViewModel.setProperty("/Filterstatus", "");
			oViewModel.setProperty("/FilterHolder", "");
			this.onFilterSearch();
		}

	});
});