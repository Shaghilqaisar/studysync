/**
 * ==============================================================================
 * PEER STUDY PARTNER FINDER - JAVASCRIPT FUNDAMENTALS
 * Syllabus Topic:
 * 1. Variables and Constants (const vs let)
 * 2. Data Types:
 *    - Primitive: String, Number, Boolean, Null, Undefined
 *    - Non-Primitive: Object, Array
 * 3. Basic DOM Interaction & Event Handling
 * ==============================================================================
 */

// ------------------------------------------------------------------------------
// 1. VARIABLES & CONSTANTS DECLARATION
// - 'const': used for variables that should never be reassigned.
// - 'let': used for variables whose values will change over time.
// ------------------------------------------------------------------------------

// String data type (Constant)
const APP_NAME = "StudySync";

// Number data type (Let - will change when requests are accepted/declined)
let pendingRequestCount = 2;

// Boolean data type (User login / active status)
let isUserLoggedIn = true;

// ------------------------------------------------------------------------------
// 2. DATA TYPES: ARRAY OF OBJECTS (Partner Profiles)
// Demonstrating Strings, Numbers, Booleans, Arrays, and Objects.
// ------------------------------------------------------------------------------
const initialPartners = [
  {
    id: 1,                                        // Number
    name: "Aarav Sharma",                         // String
    initials: "AS",                               // String
    branch: "B.Tech CSE - 1st Sem",               // String
    primarySubject: "Data Structures & Algorithms", // String
    secondarySubject: "Python",                   // String
    studyMode: "Online (Google Meet/Discord)",    // String
    availability: "Evenings (6 PM - 8 PM)",       // String
    rating: 4.8,                                  // Number (Floating point)
    hoursPerWeek: 6,                              // Number (Integer)
    isVerified: true,                             // Boolean
    bio: "Focusing on Recursion, Linked Lists, and Stacks. Looking for a partner to solve 2-3 LeetCode problems daily."
  },
  {
    id: 2,
    name: "Diya Verma",
    initials: "DV",
    branch: "B.Tech CSE - 1st Sem",
    primarySubject: "Mathematics-I",
    secondarySubject: "Calculus",
    studyMode: "Library / Campus",
    availability: "Afternoon (2 PM - 4 PM)",
    rating: 4.9,
    hoursPerWeek: 8,
    isVerified: true,
    bio: "Need help with Eigenvalues, Matrices, and Differential Equations. Can explain C programming logic in return!"
  },
  {
    id: 3,
    name: "Karan Mehta",
    initials: "KM",
    branch: "B.Tech CSE - 1st Sem",
    primarySubject: "Web Technologies",
    secondarySubject: "HTML & CSS",
    studyMode: "Hybrid",
    availability: "Night (8 PM - 10 PM)",
    rating: 4.7,
    hoursPerWeek: 5,
    isVerified: true,
    bio: "Building responsive frontends and practicing CSS Grid/Flexbox layouts. Let's build small projects together."
  },
  {
    id: 4,
    name: "Sneha Reddy",
    initials: "SR",
    branch: "B.Tech CSE - 1st Sem",
    primarySubject: "Digital Electronics",
    secondarySubject: "Logic Gates",
    studyMode: "Library / Campus",
    availability: "Mornings (8 AM - 10 AM)",
    rating: 4.6,
    hoursPerWeek: 4,
    isVerified: false,
    bio: "Struggling with Boolean Algebra simplification and K-Maps. Need an accountability partner for mid-term exams."
  },
  {
    id: 5,
    name: "Vikram Iyer",
    initials: "VI",
    branch: "B.Tech CSE - 1st Sem",
    primarySubject: "Python Programming",
    secondarySubject: "Data Structures",
    studyMode: "Online (Google Meet/Discord)",
    availability: "Weekends Only",
    rating: 4.8,
    hoursPerWeek: 10,
    isVerified: true,
    bio: "Practicing Python basics, control flow, functions, and string manipulation. Available for weekend marathon sessions."
  }
];

// In-memory working copy of partners (Let allows array mutations)
let partnersList = [...initialPartners];

// ------------------------------------------------------------------------------
// 3. DOM ELEMENTS SELECTION
// ------------------------------------------------------------------------------
const partnerGrid = document.getElementById("partner-grid");
const searchInput = document.getElementById("search-input");
const subjectFilter = document.getElementById("subject-filter");
const modeFilter = document.getElementById("mode-filter");
const resetFilterBtn = document.getElementById("reset-filter-btn");
const requestBadge = document.getElementById("request-badge");
const toastElement = document.getElementById("toast-notification");
const toastMessage = document.getElementById("toast-message");

// ------------------------------------------------------------------------------
// 4. FUNCTION TO RENDER PARTNER CARDS
// Dynamically constructs HTML elements using template literals
// ------------------------------------------------------------------------------
function renderPartners(partners) {
  // Clear existing cards
  partnerGrid.innerHTML = "";

  if (partners.length === 0) {
    partnerGrid.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 2rem; background: #fff; border-radius: 8px;">
        <p style="color: #64748b; font-size: 1.1rem;">No matching study partners found.</p>
        <p style="font-size: 0.9rem; color: #94a3b8;">Try clearing the search query or selecting "All Subjects".</p>
      </div>
    `;
    return;
  }

  // Loop through partners array using forEach
  partners.forEach(function (partner) {
    const card = document.createElement("article");
    card.className = "partner-card";

    card.innerHTML = `
      <div>
        <div class="card-top">
          <div class="avatar-circle">${partner.initials}</div>
          <div class="card-title">
            <h3>${partner.name}</h3>
            <span class="card-subtitle">${partner.branch}</span>
          </div>
        </div>

        <div class="card-tags">
          <span class="tag-subject">${partner.primarySubject}</span>
          <span class="tag-mode">${partner.studyMode.split(" ")[0]}</span>
        </div>

        <p class="card-bio">${partner.bio}</p>

        <div class="card-meta">
          <strong>Timing:</strong> ${partner.availability} <br>
          <strong>Hours:</strong> ${partner.hoursPerWeek} hrs/week &bull; 
          <strong>Rating:</strong> &#9733; ${partner.rating}
        </div>
      </div>

      <div class="card-actions">
        <button class="btn btn-primary btn-sm" onclick="sendPartnerRequest(${partner.id}, '${partner.name}')">
          Send Request
        </button>
        <button class="btn btn-secondary btn-sm" onclick="previewProfile('${partner.name}')">
          View Profile
        </button>
      </div>
    `;

    partnerGrid.appendChild(card);
  });
}

// ------------------------------------------------------------------------------
// 5. FILTERING LOGIC (Demonstrating Strings, Conditionals & Loops)
// ------------------------------------------------------------------------------
function filterPartners() {
  const query = searchInput.value.toLowerCase().trim();
  const selectedSubject = subjectFilter.value;
  const selectedMode = modeFilter.value;

  const filtered = partnersList.filter(function (partner) {
    // String matching
    const matchesSearch = 
      partner.name.toLowerCase().includes(query) ||
      partner.primarySubject.toLowerCase().includes(query) ||
      partner.bio.toLowerCase().includes(query);

    // Subject dropdown check
    const matchesSubject = (selectedSubject === "all") || (partner.primarySubject === selectedSubject);

    // Mode dropdown check
    const matchesMode = (selectedMode === "all") || (partner.studyMode === selectedMode);

    return matchesSearch && matchesSubject && matchesMode;
  });

  renderPartners(filtered);
}

// Attach Event Listeners to inputs
if (searchInput) searchInput.addEventListener("input", filterPartners);
if (subjectFilter) subjectFilter.addEventListener("change", filterPartners);
if (modeFilter) modeFilter.addEventListener("change", filterPartners);

if (resetFilterBtn) {
  resetFilterBtn.addEventListener("click", function () {
    searchInput.value = "";
    subjectFilter.value = "all";
    modeFilter.value = "all";
    renderPartners(partnersList);
    showToast("Filters reset to default.");
  });
}

// ------------------------------------------------------------------------------
// 6. ACTION HANDLERS: PARTNER REQUESTS & TOAST NOTIFICATION
// ------------------------------------------------------------------------------

/**
 * Sends a study partner request to a student
 * @param {number} partnerId
 * @param {string} partnerName
 */
function sendPartnerRequest(partnerId, partnerName) {
  showToast(`Study partner request sent to ${partnerName}!`);
}

/**
 * Handles accepting or declining a pending study partner request
 * @param {string} cardId
 * @param {string} status ('accepted' | 'declined')
 * @param {string} studentName
 */
function handleRequest(cardId, status, studentName) {
  const cardElement = document.getElementById(cardId);
  if (!cardElement) return;

  if (status === "accepted") {
    cardElement.style.borderLeft = "5px solid #10b981";
    cardElement.innerHTML = `
      <div style="padding: 0.5rem 0; color: #166534; font-weight: 600;">
        &check; You accepted <strong>${studentName}</strong>'s study request! You can now message each other.
      </div>
    `;
    showToast(`Connected with ${studentName}!`);
  } else {
    cardElement.style.opacity = "0.4";
    cardElement.innerHTML = `
      <div style="padding: 0.5rem 0; color: #991b1b;">
        &times; Study request from ${studentName} was declined.
      </div>
    `;
    showToast(`Request from ${studentName} declined.`);
  }

  // Update request count badge
  if (pendingRequestCount > 0) {
    pendingRequestCount--;
    if (requestBadge) {
      requestBadge.textContent = pendingRequestCount;
      if (pendingRequestCount === 0) {
        requestBadge.style.display = "none";
      }
    }
  }
}

/**
 * Previews student details in a quick notification
 * @param {string} name
 */
function previewProfile(name) {
  showToast(`Opening profile for ${name}...`);
}

// ------------------------------------------------------------------------------
// 7. CHATBOX DEMO (DOM Element Creation & Event Handling)
// ------------------------------------------------------------------------------
function sendChatMessage(event) {
  event.preventDefault(); // Prevents default form refresh
  const chatInput = document.getElementById("chat-input");
  const chatContainer = document.getElementById("chat-messages");

  const messageText = chatInput.value.trim();
  if (messageText === "") return;

  // Create new message DOM element
  const msgDiv = document.createElement("div");
  msgDiv.className = "msg msg-sent";

  const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  msgDiv.innerHTML = `
    <p>${messageText}</p>
    <span class="msg-time">${currentTime}</span>
  `;

  chatContainer.appendChild(msgDiv);
  chatInput.value = "";

  // Auto-scroll chat box to bottom
  chatContainer.scrollTop = chatContainer.scrollHeight;

  // Simulated auto-reply after 1.5 seconds
  setTimeout(function () {
    const replyDiv = document.createElement("div");
    replyDiv.className = "msg msg-received";
    replyDiv.innerHTML = `
      <p>Sounds great! Let's connect at our agreed time.</p>
      <span class="msg-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
    `;
    chatContainer.appendChild(replyDiv);
    chatContainer.scrollTop = chatContainer.scrollHeight;
  }, 1200);
}

// ------------------------------------------------------------------------------
// 8. SAFETY & PRIVACY CONTROLS (Report & Block Handlers)
// ------------------------------------------------------------------------------
function reportUser(userName) {
  const reason = prompt(`Please enter the reason for reporting ${userName}:`, "Inappropriate behavior or spam");
  if (reason) {
    showToast(`Report filed for ${userName}. Our campus admin will review it.`);
  }
}

function blockUser(userName) {
  const confirmBlock = confirm(`Are you sure you want to block ${userName}? They won't be able to send you study requests or messages.`);
  if (confirmBlock) {
    showToast(`${userName} has been blocked.`);
  }
}

// ------------------------------------------------------------------------------
// 9. PROFILE REGISTRATION HANDLER (Form Data Processing)
// ------------------------------------------------------------------------------
function handleProfileSubmit(event) {
  event.preventDefault(); // Prevent page reload

  // Extract form field values (String & Number data types)
  const fullname = document.getElementById("fullname").value;
  const primarySubject = document.getElementById("primary-subject").value;
  const hours = Number(document.getElementById("study-hours").value);
  const bestTime = document.getElementById("best-time").value;
  const bio = document.getElementById("bio").value;

  // Selected radio button for study mode
  const studyMode = document.querySelector('input[name="study_mode"]:checked').value;

  // Calculate initials (e.g., "Priya Sharma" -> "PS")
  const nameParts = fullname.trim().split(" ");
  let initials = nameParts[0][0].toUpperCase();
  if (nameParts.length > 1) {
    initials += nameParts[nameParts.length - 1][0].toUpperCase();
  }

  // Create a new student partner Object
  const newPartner = {
    id: partnersList.length + 1,
    name: fullname,
    initials: initials,
    branch: "B.Tech CSE - 1st Sem",
    primarySubject: primarySubject,
    studyMode: studyMode,
    availability: bestTime,
    rating: 5.0,
    hoursPerWeek: hours,
    isVerified: true,
    bio: bio
  };

  // Prepend to list (Array unshift)
  partnersList.unshift(newPartner);

  // Re-render partner cards to display new profile immediately
  renderPartners(partnersList);

  // Reset form and notify user
  document.getElementById("profile-form").reset();
  showToast(`Profile created successfully for ${fullname}!`);

  // Smooth scroll back to find partners section
  document.getElementById("find-partners").scrollIntoView({ behavior: "smooth" });
}

// ------------------------------------------------------------------------------
// 10. TOAST NOTIFICATION UTILITY
// ------------------------------------------------------------------------------
let toastTimer = null;

function showToast(message) {
  if (!toastElement || !toastMessage) return;

  toastMessage.textContent = message;
  toastElement.classList.add("show");

  // Clear existing timer if triggered quickly
  if (toastTimer) {
    clearTimeout(toastTimer);
  }

  // Auto-hide after 3 seconds
  toastTimer = setTimeout(function () {
    toastElement.classList.remove("show");
  }, 3000);
}

// ------------------------------------------------------------------------------
// 11. INITIALIZATION ON PAGE LOAD
// ------------------------------------------------------------------------------
document.addEventListener("DOMContentLoaded", function () {
  console.log(`${APP_NAME} initialized for 1st Semester B.Tech CSE.`);
  renderPartners(partnersList);
});
