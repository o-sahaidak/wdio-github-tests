Test Case 1 – Open Main Page

Pre-conditions:
User is not logged in. Browser is open with a clean session

Steps:
1. Open https://github.com

Expected Result:
GitHub homepage is displayed without errors
Logo is visible in the top-left corner
Search input is visible in the header
"Sign in" button is present in the top-right corner
"Sign up" button is visible on the page

Test Script:
Navigate to "https://github.com"
Assert page title contains "GitHub"
Assert element [sign in button] is visible
Assert element [search input] is visible
Assert element [GitHub logo] is visible



Test Case 2 – Search for Repository by Keyword

Pre-conditions:
User is not logged in. GitHub homepage is open

Steps:
1. Open https://github.com
2. Click on the search input in the header
3. Type "car"
4. Press Enter

Expected Result:
User is redirected to the search results page
URL contains the string "car" (e.g. https://github.com/search?q=car...)
Page heading or title contains "car"
At least one repository result is displayed in the list

Test Script:
Navigate to "https://github.com"
Click element [search input]
Type "car"
Press Enter
Assert current URL contains "car"
Assert element [results list] is visible
Assert results count > 0
Assert page heading contains "car"



Test Case 3 – Empty Search Submit

Pre-conditions:
User is not logged in. GitHub homepage is open

Steps:
1. Open https://github.com
2. Click on the search input in the header
3. Press Enter without typing anything

Expected Result:
User is redirected to /search?q=
No repository results are shown
No errors or broken layout appear on the page

Test Script:
Navigate to "https://github.com"
Click element [search input]
Press Enter
Assert current URL contains "/search?q="
Assert element [results list] is NOT present OR is empty
Assert no error message is displayed



Test Case 4 – Search for Non-Existing Repository

Pre-conditions:
User is not logged in. GitHub homepage is open

Steps:
1. Open https://github.com
2. Click on the search input in the header
3. Type "asdfsggetqdsgbn"
4. Press Enter

Expected Result:
User is redirected to the search results page
URL contains "asdfsggetqdsgbn"
Empty state message is displayed
No repository cards are shown in the results list

Test Script (pseudocode):
Navigate to "https://github.com"
Click element [search input]
Type "asdfsggetqdsgbn"
Press Enter
Assert current URL contains "asdfsggetqdsgbn"
Assert element [results list] is empty OR not present
Assert element [empty state message] is visible



Test Case 5 – Open Repository from Search Results

Pre-conditions:
User is not logged in. GitHub homepage is open

Steps:
1. Open https://github.com
2. Click on the search input in the header
3. Type "car"
4. Press Enter
5. Click on the first repository in the results list

Expected Result:
Repository page is opened
URL matches the repository path (e.g. https://github.com/{owner}/{repo-name})
Repository name is displayed on the page
Repository content is visible

Test Script (pseudocode):
Navigate to "https://github.com"
Click element [search input]
Type "car"
Press Enter
Assert results count > 0
Store first result name as [expected_repo_name]
Click element [first result link]
Assert current URL matches pattern "github.com/{owner}/{repo}"
Assert page heading contains [expected_repo_name]