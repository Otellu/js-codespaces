# Pizza Shop Challenge

Welcome to the Pizza Shop Challenge! This is a full-stack application where you'll be implementing key features to complete the pizza ordering system.

### 🎯 **Your tasks** (What you need to implement)

#### **Feature 1: Filter, Sort & Pagination**

#### **Feature 2: Order Model Design**

#### **Feature 3: Status update via Webhook Implementation**

---

# 🚀 Getting started

<details>

<summary><i>Open instructions</i></summary>

### 1. Install Dependencies

```bash
# Install all dependencies (root, backend, and frontend)
npm run install:all
```

### 2. Initialize Database

```bash
# Initialize PostgreSQL database with tables and seed data
npm run db:init
```

### 3. Start Development Servers

```bash
# Start both backend and frontend servers
npm run dev

# Or start them separately:
# Terminal 1 - Backend
npm run dev:backend

# Terminal 2 - Frontend
npm run dev:frontend
```

#### **Login Credentials**

**Admin Account:**

- Email: `admin@admin.com`
- Password: `password123`
- Role: Administrator (can manage pizzas, view all orders, access admin dashboard)

**Note:** Regular user accounts can be created through the signup process on the frontend.

</details>

---

# 🎯 **TASK 1: Filter, Sort & Pagination System**

<details>

<summary><i>Open instructions</i></summary>

**Time Estimate**: 30-40 minutes

## 🎬 What You're Building

You'll implement a pizza browsing system that lets users:

- Filter pizzas by diet type (All/Veg/Non-Veg)
- Sort by price (Low to High, High to Low)
- Load more pizzas as they scroll (infinite scroll)

## 📊 Sample Data Context

The database contains ~50 pizzas with these properties:

```javascript
{
  "_id": "...",
  "name": "Margherita",
  "price": 12.99,
  "isVegetarian": true,
  "description": "...",
  "imageUrl": "..."
}
```

## 🔧 Backend Implementation

**File**: `backend/src/controllers/pizzaController.js`
**File**: [backend/src/controllers/pizzaController.js](./backend/src/controllers/pizzaController.js)

### Query Parameters to Handle:

- `veg`: `true` | `false` (optional - when omitted, shows all pizzas)
- `sortBy`: `'price'` | `'createdAt'` (default: 'createdAt')
- `sortOrder`: `'asc'` | `'desc'` (default: 'desc' for newest first)
- `page`: number (default: 1)
- `limit`: number (default: 10)

### Required Response Format:

```json
{
  "pizzas": [...],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalCount": 45,
    "hasNextPage": true,
    "hasPreviousPage": false,
    "limit": 10
  }
}
```

### Test Your Backend:

```bash
# Test in terminal:
  npm run feat-1:test
```

## 🎨 Frontend Implementation

**File**: `frontend/src/components/PizzaList.js`

### Filter Controls Required:

- [ ] Three buttons: "All", "Veg", "Non-Veg"
- [ ] Active state styling for selected filter
- [ ] Clear visual feedback when filter changes

### Sort Controls Required:

- [ ] Dropdown with options: "Default" (newest first), "Price: Low to High", "Price: High to Low"
- [ ] Default to "Default" (sorted by createdAt desc)
- [ ] Visual indicator of current sort option

### Infinite Scroll Required:

- [ ] Use Intersection Observer API
- [ ] Load next page when user scrolls near bottom
- [ ] Show loading spinner while fetching
- [ ] Handle "no more results" state
- [ ] Handle API errors gracefully

## ✅ Success Criteria

**You'll know it's working when:**

1. Filter buttons change the displayed pizzas correctly
2. Sort dropdown reorders pizzas by price
3. Scrolling to bottom loads more pizzas automatically
4. Loading states show during API calls
5. "No more pizzas" message appears at the end

## 🧪 Quick Verification

1. Start with "All" filter, "Default" sort (newest pizzas first)
2. Click "Veg" - only vegetarian pizzas display (still newest first)
3. Change sort to "Price: Low to High" - cheapest veg pizzas first
4. Click "Non-Veg" - only non-vegetarian pizzas, cheapest first
5. Change to "Price: High to Low" - most expensive non-veg pizzas first
6. Scroll down - more pizzas load automatically

## ⚠️ Common Gotchas

- Remember to reset to page 1 when filters/sort change
- Handle empty results (no veg pizzas found)
- Prevent duplicate API calls during scroll
- Clear previous results when changing filters
- When no `veg` parameter is sent, show all pizzas (don't filter)
- Default sort should be newest pizzas first (createdAt desc)

## 🔗 API Examples

```bash
# Get all pizzas, newest first (default)
GET /api/pizzas?page=1&limit=10

# Get all pizzas sorted by price (cheapest first)
GET /api/pizzas?sortBy=price&sortOrder=asc&page=1&limit=10

# Get only vegetarian pizzas, most expensive first
GET /api/pizzas?veg=true&sortBy=price&sortOrder=desc&page=1&limit=10

# Get only non-vegetarian pizzas, newest first
GET /api/pizzas?veg=false&page=2&limit=10
```

</details>

---


## 📋 Submission Checklist

### What You Need to Complete:

- [ ] **Task**: Complete filter/sort/pagination system

### Quality Standards:

- [ ] All TODO comments addressed
- [ ] Code follows existing patterns and conventions
- [ ] Proper error handling and validation
- [ ] Clean, readable code with good naming
- [ ] Features work as specified

### Testing Your Implementation:

- [ ] Filter and search functionality works
- [ ] Infinite scroll loads more pizzas
- [ ] Order creation and history work
- [ ] Webhook updates order status
- [ ] Admin dashboard displays correctly

---

# 🏆 Success Criteria

### Evaluation Criteria

Your challenge submission will be evaluated on:

- Clean, readable code with consistent formatting
- Proper naming conventions and code organization
- Following existing project patterns and conventions
- Appropriate use of modern JavaScript/React features
- Error handling and validation implementation

- **Feature 1**: Filter/Sort/Pagination functionality
- **Feature 2**: Order Model schema design and testing
- **Feature 3**: Webhook implementation and status updates
- All tests passing (especially Order model tests)
- Requirements met as specified in each task

---

# 🧪 Testing Commands

#### **Run All Tests**

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test
```

#### **Test Specific Features**

```bash
# Test Order Model implementation
cd backend
npm test order.model.test.js

# Test with coverage
npm test:coverage

# Watch mode for development
npm test:watch
```
