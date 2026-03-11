"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const bus_1 = require("./bus");
const nats_1 = require("nats");
jest.mock("nats", () => {
    const mConnection = {
        publish: jest.fn(),
        subscribe: jest.fn(() => ({
            [Symbol.asyncIterator]() {
                return {
                    next() {
                        return Promise.resolve({ done: true });
                    }
                };
            }
        })),
        close: jest.fn()
    };
    return {
        connect: jest.fn(() => Promise.resolve(mConnection)),
        StringCodec: jest.fn(() => ({
            encode: jest.fn(),
            decode: jest.fn()
        }))
    };
});
describe("NatsBus", () => {
    let bus;
    beforeEach(() => {
        bus = new bus_1.NatsBus();
    });
    afterEach(() => {
        jest.clearAllMocks();
    });
    it("should initialize nats connection", async () => {
        await bus.init();
        expect(nats_1.connect).toHaveBeenCalledTimes(1);
    });
    it("should publish tasks and subscribe to results", async () => {
        await bus.init();
        await bus.publishTask("task_topic", { taskId: "123", prompt: "Hello" });
        const mockConn = await nats_1.connect.mock.results[0].value;
        expect(mockConn.publish).toHaveBeenCalled();
        const mockCallback = jest.fn();
        bus.subscribeResults("result_topic", mockCallback);
        expect(mockConn.subscribe).toHaveBeenCalled();
    });
});
//# sourceMappingURL=bus.test.js.map