#!/bin/bash
# Block a deploy while the Pelican devserver is running.
# Both write to output/, and devserver pages use relative URLs that
# would break every link on the live site if they were pushed.
command=$(jq -r '.tool_input.command')

if [[ "$command" == *"make github"* ]] && pgrep -f "pelican -lr" > /dev/null; then
    echo "Devserver is running. Stop it before deploying: pkill -f 'pelican -lr'" >&2
    exit 2
fi
exit 0
