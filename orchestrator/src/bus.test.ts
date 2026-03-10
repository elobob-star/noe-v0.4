import { NatsBus } from "./bus";
import { connect, NatsConnection } from "nats";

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
  let bus: NatsBus;

  beforeEach(() => {
    bus = new NatsBus();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should initialize nats connection", async () => {
    await bus.init();
    expect(connect).toHaveBeenCalledTimes(1);
  });

  it("should publish tasks and subscribe to results", async () => {
    await bus.init();
    
    await bus.publishTask("task_topic", { taskId: "123", prompt: "Hello" });
    const mockConn = await (connect as jest.Mock).mock.results[0].value;
    expect(mockConn.publish).toHaveBeenCalled();

    const mockCallback = jest.fn();
    bus.subscribeResults("result_topic", mockCallback);
    expect(mockConn.subscribe).toHaveBeenCalled();
  });
});
