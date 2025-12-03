/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["app/project1/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
