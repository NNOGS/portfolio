// Automatically update the copyright year

const copyright = document.querySelector("footer p");

if (copyright) {
    copyright.innerHTML =
        `&copy; ${new Date().getFullYear()} NNOGS. All rights reserved.`;
}