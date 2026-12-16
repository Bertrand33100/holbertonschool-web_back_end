const assert = require("assert");
const sinon = require("sinon");
const Utils = require("./utils");
const sendPaymentRequestToApi = require("./3-payment");

describe("sendPaymentRequestToApi", function () {
  afterEach(function () {
    sinon.restore();
  });

  it("uses Utils.calculateNumber to calculate and log the total", function () {
    const expectedTotal = Utils.calculateNumber("SUM", 100, 20);
    const calculateNumberSpy = sinon.spy(Utils, "calculateNumber");
    const consoleLogSpy = sinon.spy(console, "log");

    sendPaymentRequestToApi(100, 20);

    assert.strictEqual(calculateNumberSpy.calledOnce, true);
    assert.deepStrictEqual(calculateNumberSpy.firstCall.args, ["SUM", 100, 20]);
    assert.strictEqual(calculateNumberSpy.returnValues[0], expectedTotal);
    assert.strictEqual(consoleLogSpy.calledOnce, true);
    assert.deepStrictEqual(consoleLogSpy.firstCall.args, [`The total is: ${expectedTotal}`]);
  });
});