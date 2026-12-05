#!/bin/bash
# Prototype gate: a full-size image render needs the user's approval.
# The 512px preview runs freely. Any other size raises a permission prompt.
command=$(jq -r '.tool_input.command // ""')

if [[ "$command" == *"generate-image.ts"* ]] && [[ "$command" != *"--size 512px"* ]]; then
    jq -n '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "ask",
        permissionDecisionReason: "Prototype gate: full-size image render. Approve only if you have seen and accepted the 512px preview."}}'
fi
exit 0
