# Architecture rules
- Keep localization in a shared client-side catalog and reactive language hook; translate presentation only so stored exercise data and tactical identifiers remain unchanged.- Instructor console (InstructorConsole) shows the exercise in the centre frame, independent of any ship; independent-mode contacts are offset by each unit's position.

- Use InstructorConsole as the single exercise plot in Master; keep formation and scenario controls above it to avoid duplicate fleet/contact views.
- Instructor repairs persist the full unit reset before notifying consoles; disconnected ships must not depend on a command-station listener to recover.
