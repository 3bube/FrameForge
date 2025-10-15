export interface EditAction {
  type: string;
  [key: string]: any;
}

export interface EditPlan {
  actions: EditAction[];
  timestamp?: number;
}

/**
 * Mock AI parser that converts natural language commands to JSON edit plans
 * In production, this would call OpenAI/Gemini API
 */
export async function parseEditCommand(prompt: string): Promise<EditPlan> {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 800));

  // Mock parsing logic based on keywords
  const lowerPrompt = prompt.toLowerCase();
  const actions: EditAction[] = [];

  // Background color detection
  if (lowerPrompt.includes("background") && lowerPrompt.includes("red")) {
    actions.push({ type: "replace_background", color: "red" });
  } else if (
    lowerPrompt.includes("background") &&
    lowerPrompt.includes("blue")
  ) {
    actions.push({ type: "replace_background", color: "blue" });
  } else if (
    lowerPrompt.includes("background") &&
    lowerPrompt.includes("blur")
  ) {
    actions.push({ type: "blur_background", intensity: 0.8 });
  }

  // Text overlay detection
  if (lowerPrompt.includes("text") || lowerPrompt.includes("add")) {
    const textMatch = lowerPrompt.match(/['"]([^'"]+)['"]/);
    const text = textMatch ? textMatch[1] : "Sample Text";

    const position = lowerPrompt.includes("bottom")
      ? "bottom_center"
      : lowerPrompt.includes("top")
        ? "top_center"
        : "center";

    const style = lowerPrompt.includes("cinematic")
      ? "cinematic"
      : lowerPrompt.includes("bold")
        ? "bold"
        : "default";

    actions.push({
      type: "add_text",
      text,
      position,
      style,
      color: lowerPrompt.includes("white") ? "#ffffff" : "#000000",
    });
  }

  // Filter effects
  if (lowerPrompt.includes("cinematic")) {
    actions.push({ type: "apply_filter", filter: "cinematic", intensity: 0.7 });
  }
  if (lowerPrompt.includes("brighten") || lowerPrompt.includes("brighter")) {
    actions.push({ type: "adjust_brightness", value: 1.3 });
  }
  if (lowerPrompt.includes("darken") || lowerPrompt.includes("darker")) {
    actions.push({ type: "adjust_brightness", value: 0.7 });
  }

  // Color adjustments
  if (lowerPrompt.includes("saturate") || lowerPrompt.includes("vibrant")) {
    actions.push({ type: "adjust_saturation", value: 1.5 });
  }

  // If no specific actions detected, add a generic one
  if (actions.length === 0) {
    actions.push({
      type: "interpret_command",
      original: prompt,
      note: "Command recognized - awaiting implementation",
    });
  }

  return {
    actions,
    timestamp: Date.now(),
  };
}

/**
 * Format the edit plan for display in chat
 */
export function formatEditPlan(plan: EditPlan): string {
  return JSON.stringify(plan, null, 2);
}
