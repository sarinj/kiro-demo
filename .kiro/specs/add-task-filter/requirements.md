# Filter the checklist

As someone with a mix of open and finished tasks, I want to switch views
without losing my place or changing saved tasks.

## 1. Choose a view

1.1 WHEN the page opens with no filter or an unknown filter THEN the page SHALL show All.
1.2 WHEN the user chooses Active or Completed THEN the page SHALL show only
matching tasks in their original order.
1.3 WHEN a view is selected THEN the controls SHALL expose the selected state
visually and to assistive technology and support keyboard operation.

## 2. Keep the URL useful

2.1 WHEN a user selects a view THEN the URL SHALL use `?filter=active` or
`?filter=completed`. All SHALL remove the filter key and keep unrelated parameters.
2.2 WHEN a user reloads, opens a link or navigates back THEN the visible view
SHALL follow the URL.

## 3. Preserve the full list

3.1 WHEN the filter changes THEN the stored tasks, progress count and remaining
count SHALL stay unchanged.
3.2 WHEN a task changes status THEN it SHALL immediately enter or leave the
matching view. Clear completed SHALL still operate on the full list.
3.3 WHEN a nonempty list has no matches THEN the view SHALL explain that no
tasks match. An empty list SHALL keep the original add-task prompt.
