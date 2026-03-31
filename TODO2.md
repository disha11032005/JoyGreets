# Fix Categories 500 Error (FK user_id=0)

## Analysis:
- FK violation: tblcategories.user_id must exist in tblusers
- Frontend sends {categoryName, displayOrder}
- Entity defaults userId=0 (invalid)

## Plan:
1. Update CategoryController.createCategory: Set defaults (userId=13, timestamps, isActive=true, isDefault=false, isDelete=false)
2. Restart backend
3. Test save

**UserId=13 matches Contacts hardcode.**
