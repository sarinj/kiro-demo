# Return from an unknown URL

As a user opening a stale bookmark, I want a way back to my list.

1. WHEN a user visits / THEN Daylist SHALL show My tasks beneath the shared header.
2. WHEN a path matches no page THEN Daylist SHALL keep the header and display
   Page not found with a Back to my tasks link.
3. WHEN the user follows the link THEN Daylist SHALL navigate to / and show
   the checklist without remounting the shared header.
