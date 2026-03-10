import { CacheLayer } from "./cache";
import { createClient } from "redis";

jest.mock("redis", () => {
  const mClient = {
    connect: jest.fn(),
    set: jest.fn(),
    get: jest.fn(),
    quit: jest.fn(),
    on: jest.fn(),
  };
  return {
    createClient: jest.fn(() => mClient)
  };
});

describe("CacheLayer", () => {
  let cache: CacheLayer;
  let mockClient: any;

  beforeEach(() => {
    cache = new CacheLayer();
    mockClient = createClient();
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it("should initialize redis client and connect", async () => {
    await cache.init();
    expect(mockClient.connect).toHaveBeenCalledTimes(1);
  });

  it("should store and fetch context delta", async () => {
    await cache.init();
    mockClient.get.mockResolvedValue("delta-value");

    await cache.storeContext("node_1", "full-context-here");
    expect(mockClient.set).toHaveBeenCalledWith("ctx:node_1", "full-context-here", { EX: 300 });

    const delta = await cache.fetchDelta("node_1");
    expect(delta).toBe("delta-value");
    expect(mockClient.get).toHaveBeenCalledWith("ctx:node_1");
  });
});
