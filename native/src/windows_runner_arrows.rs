use crate::research_input::ResearchInputService;
use std::sync::Arc;
use tauri::EventLoopMessage;
use tauri_runtime_wry::tao::{
    event::{DeviceEvent, ElementState, Event},
    event_loop::{ControlFlow, EventLoopProxy, EventLoopWindowTarget},
    keyboard::KeyCode,
};
use tauri_runtime_wry::{
    Context, EventLoopIterationContext, Message, Plugin, PluginBuilder, WebContextStore,
};

pub(crate) struct RunnerArrows(pub Arc<ResearchInputService>);

impl PluginBuilder<EventLoopMessage> for RunnerArrows {
    type Plugin = Self;

    fn build(self, _context: Context<EventLoopMessage>) -> Self {
        self
    }
}

impl Plugin<EventLoopMessage> for RunnerArrows {
    fn on_event(
        &mut self,
        event: &Event<Message<EventLoopMessage>>,
        _event_loop: &EventLoopWindowTarget<Message<EventLoopMessage>>,
        _proxy: &EventLoopProxy<Message<EventLoopMessage>>,
        _control_flow: &mut ControlFlow,
        _context: EventLoopIterationContext<'_, EventLoopMessage>,
        _web_context: &WebContextStore,
    ) -> bool {
        if let Event::DeviceEvent {
            event: DeviceEvent::Key(key),
            ..
        } = event
        {
            let code = match key.physical_key {
                KeyCode::ArrowUp => "ArrowUp",
                KeyCode::ArrowDown => "ArrowDown",
                KeyCode::ArrowLeft => "ArrowLeft",
                KeyCode::ArrowRight => "ArrowRight",
                _ => return false,
            };
            self.0
                .observe_raw_arrow(code, key.state == ElementState::Pressed);
        }
        false
    }
}
