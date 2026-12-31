import { expect, expectTypeOf, it } from "vitest";
import {
  DefaultLogger, EventType, MessageHandler, WSClient, WsCmd,
  type TemplateCardEventData,
} from "../src";

it("exposes the nested template card fields on the typed callback", () => {
  const client = new WSClient({ botId: "test", secret: "test" });
  const card = { card_type: "button_interaction", event_key: "confirm", task_id: "task-1" };
  const event: TemplateCardEventData = {
    eventtype: EventType.TemplateCardEvent,
    template_card_event: card,
  };

  let received: TemplateCardEventData | undefined;
  client.on("event.template_card_event", (frame) => {
    received = frame.body?.event;
  });
  new MessageHandler(new DefaultLogger()).handleFrame({
    cmd: WsCmd.EVENT_CALLBACK,
    headers: { req_id: "test" },
    body: { msgtype: "event", event },
  }, client);

  expectTypeOf(received?.template_card_event?.event_key).toEqualTypeOf<string | undefined>();
  expect(received?.template_card_event).toEqual(card);
});
