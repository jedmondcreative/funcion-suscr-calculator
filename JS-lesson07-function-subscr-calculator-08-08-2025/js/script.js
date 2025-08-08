var subTypeElement = document.querySelector("#subscription");
var subDurationElement = document.querySelector("#months");
var result = document.querySelector(".result");
var subType = "basic";
var subDuration = Number(1);

subTypeElement.addEventListener("click", function(e) {
    subType = e.target.value;
    //console.log(subType);
    updateSubscriptionDiv();
});

subDurationElement.addEventListener("click", function(e) {
    subDuration = Number(e.target.value);
    //console.log(subDuration);
    updateSubscriptionDiv();
});

var updateSubscriptionDiv = function () {
    var monthlyCost = 5; //might need to be a number

    if (subType === "standard") {
        monthlyCost = 7;
        };

    if (subType === "premium") {
        monthlyCost = 10;
        };

    var total = subDuration * monthlyCost;
    result.innerText = `You have chosen a ${subDuration} month ${subType} plan for $${total}.`;

};

