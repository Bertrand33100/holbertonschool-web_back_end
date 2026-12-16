const assert = require("assert");
const sinon = require("sinon");
const Utils = require("./utils");
const sendPaymentRequestToApi = require("./4-payment");

describe("sendPaymentRequestToApi", function () {
  afterEach(function () {
    sinon.restore();
  });

  it("stubs the calculation and logs the expected total", function () {
    const calculateNumberStub = sinon.stub(Utils, "calculateNumber").returns(10);
    const consoleLogSpy = sinon.spy(console, "log");

    sendPaymentRequestToApi(100, 20);

    assert.strictEqual(calculateNumberStub.calledOnce, true);
    assert.deepStrictEqual(calculateNumberStub.firstCall.args, ["SUM", 100, 20]);
    assert.strictEqual(consoleLogSpy.calledOnce, true);
    assert.deepStrictEqual(consoleLogSpy.firstCall.args, ["The total is: 10"]);
  });
});