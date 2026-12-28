# Add task filters

- [ ] 1. Support direct links to filtered views.
  - Read the filter in TodosPage and render matching rows. Preserve full-list counts.
  - Add MemoryRouter coverage for both views, invalid values and the default.
  - _Requirements: 1.1, 1.2, 2.2, 3.1_
- [ ] 2. Add keyboard-accessible view controls.
  - Wire TaskFilter to search parameters. Test pressed states, Back and unrelated parameters.
  - _Requirements: 1.2, 1.3, 2.1, 2.2_
- [ ] 3. Complete empty states and verify mutations across views.
  - Test toggling, clearing hidden completed tasks and returning to All.
  - Check both empty states, saved data and the narrow layout. Run the full check.
  - _Requirements: 1.3, 3.1, 3.2, 3.3_
