#!/bin/bash
# Outline gate: creating a new post file needs the user's approval.
# Edits to an existing post run freely.
path=$(jq -r '.tool_input.file_path // ""')

if [[ "$path" == */content/posts/*.md ]] && [[ ! -e "$path" ]]; then
    jq -n '{hookSpecificOutput: {hookEventName: "PreToolUse", permissionDecision: "ask",
        permissionDecisionReason: "Outline gate: new post file. Approve only if you have accepted the heading outline."}}'
fi
exit 0
