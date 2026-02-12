import { useState, useCallback } from "react"

/**
 * Renders an array of strings passed in that can be filtered and added to as an
 * unordered list.
 * @returns Component
 */
export default function Sidebar() {
  let [newMenuItem, setNewMenuItem] = useState("")
  // TODO: 2 Using a state hook, maintain the current menu items as an array state.
  let [menuItems, setMenuItems] = useState([])
  let [filter, setFilter] = useState("")

  // Adds a single string passed in as parameter to the state element
  // "menuItems" that holds the set of current menu items.
  let addMenuItem = useCallback((item) => {
    console.log("Added menu item")
    // TODO: 3. Add a new menu item to the correct variable associated with this class.
    setMenuItems((prevItems) => [item, ...prevItems])
  }, [])

  // TODO: 4. Display ONLY the menu items that contain the filter element value
  // "term" in them.
  const filteredItems = menuItems.filter((item) =>
    item.toLowerCase().includes(filter.toLowerCase())
  )

  // TODO: 1 Render inside the outer div an unordered list of the menu items
  return (
    <div className="p-6 max-w-md mx-auto bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Menu Sidebar</h2>

      <div className="mb-4">
        <label htmlFor="newMenuItemValue" className="block text-sm font-medium text-gray-700 mb-2">
          Add New Item:
        </label>
        <input
          type="text"
          id="newMenuItemValue"
          value={newMenuItem}
          onChange={(event) => setNewMenuItem(event.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter' && newMenuItem.trim()) {
              addMenuItem(newMenuItem)
              setNewMenuItem("")
            }
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Enter menu item..."
        />
      </div>

      <button
        onClick={() => {
          if (newMenuItem.trim()) {
            addMenuItem(newMenuItem)
            setNewMenuItem("")
          }
        }}
        className="w-full mb-4 px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
        disabled={!newMenuItem.trim()}
      >
        Add Item
      </button>

      <div className="mb-4">
        <label htmlFor="filter" className="block text-sm font-medium text-gray-700 mb-2">
          Filter Items:
        </label>
        <input
          id="filter"
          type="text"
          value={filter}
          onChange={(event) => setFilter(event.target.value)}
          placeholder="Filter by..."
          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
        />
      </div>

      {/* Display filtered menu items */}
      <div className="mt-4">
        <h3 className="text-lg font-semibold mb-2 text-gray-700">
          Menu Items ({filteredItems.length})
        </h3>
        {menuItems.length === 0 ? (
          <p className="text-gray-500 italic">No items yet. Add some above!</p>
        ) : filteredItems.length === 0 ? (
          <p className="text-gray-500 italic">No items match your filter.</p>
        ) : (
          <ul className="space-y-2">
            {filteredItems.map((item, index) => (
              <li
                key={index}
                className="px-3 py-2 bg-gray-50 rounded border border-gray-200 hover:bg-gray-100 transition-colors"
              >
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Testing Info */}
      <div className="mt-6 p-3 bg-blue-50 rounded text-sm">
        <p className="font-semibold text-blue-800 mb-1">Testing Instructions:</p>
        <ul className="text-blue-700 space-y-1 list-disc list-inside">
          <li>Type in the input and click "Add Item" or press Enter</li>
          <li>Try adding multiple items</li>
          <li>Use the filter to search items (case-insensitive)</li>
          <li>Notice items appear at the top (newest first)</li>
        </ul>
      </div>
    </div>
  )
}