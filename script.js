
//Get our list container from HTML
const campaignList = document.getElementById('campaign-list')

//try to load saved data from browser's long term memory
let savedData = localStorage.getItem('mentum_campaigns')
let campaigns = []; //start empty array

//if there is saved data, parse it back into a real array
if(savedData !== null){
    campaigns = JSON.parse(savedData)

    //then loop through the saved campaigns and put them on the screen
    for(let i = 0; i < campaigns.length; i++){
        const newListItem = document.createElement('li');
        newListItem.textContent = campaigns[i];
        campaignList.appendChild(newListItem);
    }
}


//Reach into the DOM and grab our HTML elements by their IDs
const inputField = document.getElementById("new-campaign-input");
const createButton = document.getElementById("create-btn");


 //Tell the button to "listen" for a click event (Creating New Campaign)
createButton.addEventListener("click", function(){

    // Grab the text the user typed into the input field
    const campaignTitle = inputField.value;
    // Add that title to our campaigns array
    campaigns.push(campaignTitle);

    //save and update array campaigns into local storage as string
    localStorage.setItem("mentum_campaigns", JSON.stringify(campaigns))

    const newListItem = document.createElement('li');
        newListItem.textContent = campaignTitle
        campaignList.appendChild(newListItem)

    console.log("Success! Added:", campaignTitle);
    console.log("Current Campaigns List:", campaigns);

    // Clear the input box
    inputField.value = "";
})


const clearCampaignList = document.getElementById('clear-campaigns-btn');


