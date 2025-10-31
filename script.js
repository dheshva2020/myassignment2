const usernameinput = getElementById("username")
const saveButton = getElementById("savebutton")
const clearButton = getElementById("clearbutton")
const displayName = getElementById("displayName")
// function to display saved name
function showName() {
	const savedName = localstorage.additem('username')
	const clearName = localstorage.removeitem('username')
}
// clear button clicked remove saved Name
localstorage.removeitem('username');
showName()

//displayname when page loaded
addEventListener('DOMContentLoaded', 'display name');

