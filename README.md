# Ex09 Event Registration Web Application
# Date:
# AIM:
To design, develop and deploy a web application for event registration.

# DESIGN STEPS:
## Step 1:
Create a new frame.

## Step 2:
Select any one preset size of your choice.

## Step 3:
Select the shapes you need.

## Step 4:
Import images as needed.

## Step 5:
Create pages based on your need and link them.

## Step 6:
Validate the HTML and CSS code.

## Step 6:
Publish the website in the given URL.

# DESIGN TOOL:
Figma

# CODE:
```

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Saveetha Sports Day</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>

    <h1 class="main-heading">SAVEETHA SPORTS DAY 2026</h1>

    <div class="container">

        <!-- HOME PAGE -->
        <div class="phone home">

            <div class="college-logo">
                <h2>SAVEETHA</h2>
                <p>ENGINEERING COLLEGE</p>
                <small>EDUCATION FOR EXCELLENCE</small>
            </div>

            <div class="home-content">
                <div class="college-emblem">🏆</div>

                <h2>SPORTS DAY EVENTS</h2>
                <p>Welcome to Sports Day 2026</p>

                <button class="login-btn" onclick="showMessage()">
                    LOGIN
                </button>

                <button class="register-btn"
                    onclick="document.getElementById('registration').scrollIntoView({behavior:'smooth'})">
                    REGISTER
                </button>
            </div>

            <div class="sports-art">
                🏃 🏃‍♂️ 🏃
            </div>

            <p class="tagline">"BORN TO WIN"</p>

        </div>

        <!-- EVENTS PAGE -->
        <div class="phone events">

            <h2 class="event-heading">SPORTS DAY EVENTS</h2>

            <div class="event-list">
                <p>★ &nbsp; CRICKET</p>
                <p>★ &nbsp; BADMINTON</p>
                <p>★ &nbsp; VOLLEYBALL</p>
                <p>★ &nbsp; 100 MTS</p>
                <p>★ &nbsp; 200 MTS</p>
                <p>★ &nbsp; 400 MTS</p>
                <p>★ &nbsp; 4×100 RELAY</p>
            </div>

            <div class="event-art">
                🏃‍♀️ 🏃 🏃‍♂️
            </div>

            <p class="event-footer">PLAY WITH PASSION!</p>

        </div>

        <!-- REGISTRATION PAGE -->
        <div class="phone registration" id="registration">

            <h2 class="form-heading">EVENT REGISTRATION FORM</h2>
            <p class="form-subtitle">Fill in the details</p>

            <form id="registrationForm">

                <input type="text" name="fullname"
                    placeholder="Full Name" required>

                <select name="gender" required>
                    <option value="">Gender</option>
                    <option>Male</option>
                    <option>Female</option>
                    <option>Other</option>
                </select>

                <input type="number" name="age"
                    placeholder="Age" min="1" max="100" required>

                <input type="text" name="registerNumber"
                    placeholder="Register Number" required>

                <input type="text" name="department"
                    placeholder="Department" required>

                <input type="tel" name="mobile"
                    placeholder="Mobile Number"
                    pattern="[0-9]{10}" maxlength="10" required>

                <input type="email" name="email"
                    placeholder="Email ID" required>

                <select name="event" required>
                    <option value="">Events To Register</option>
                    <option>Cricket</option>
                    <option>Badminton</option>
                    <option>Volleyball</option>
                    <option>100 MTS</option>
                    <option>200 MTS</option>
                    <option>400 MTS</option>
                    <option>4×100 Relay</option>
                </select>

                <button type="submit" class="submit-btn">
                    REGISTER
                </button>

            </form>

            <p class="form-footer">ALL THE BEST!</p>

        </div>

    </div>

    <footer>
        Developed by: Kiran | 26014662
    </footer>

    <script src="script.js"></script>

</body>
</html>

```
```

function showMessage() {
    alert("Welcome to Saveetha Sports Day 2026!");
}

document.getElementById("registrationForm").addEventListener("submit", function(event) {

    event.preventDefault();

    alert("Registration Successful! All the best!");

    document.getElementById("registrationForm").reset();

});

```
```

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: red;
    min-height: 100vh;
    padding: 12px;
}

.main-heading {
    text-align: center;
    color: blue;
    font-size: 25px;
    margin-bottom: 20px;
}

.container {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 35px;
    flex-wrap: wrap;
}

.phone {
    width: 320px;
    min-height: 650px;
    border: 6px solid darkgrey;
    border-radius: 38px;
    overflow: hidden;
    position: relative;
    padding: 22px;
    box-shadow: 0 5px 15px black;
}

/* HOME CARD */

.home {
    background: linear-gradient(
        150deg, pink, darkblue, black
    );
}

.college-logo {
    text-align: center;
    color: lightgreen;
    margin-top: 10px;
}

.college-logo h2 {
    font-size: 20px;
}

.college-logo p {
    font-size: 12px;
    font-weight: bold;
}

.college-logo small {
    font-size: 8px;
}

.home-content {
    text-align: center;
    margin-top: 48px;
}

.college-emblem {
    font-size: 75px;
    margin-bottom: 15px;
}

.home-content h2 {
    color: hotpink;
    font-size: 19px;
}

.home-content p {
    color: silver;
    font-size: 12px;
    margin: 10px;
}

button {
    cursor: pointer;
    border: none;
    font-weight: bold;
}

.login-btn,
.register-btn {
    display: block;
    width: 145px;
    margin: 22px auto;
    padding: 14px;
    background: orangered;
    color: white;
    font-size: 15px;
    border-radius: 5px;
    box-shadow: 0 3px 4px black;
}

.sports-art {
    position: absolute;
    bottom: 42px;
    left: 0;
    width: 100%;
    text-align: center;
    font-size: 38px;
    background: linear-gradient(
        transparent, rgba(255, 255, 255, 0.2)
    );
    padding: 18px 0;
}

.tagline {
    position: absolute;
    bottom: 12px;
    width: 100%;
    left: 0;
    text-align: center;
    color: forestgreen;
    font-weight: bold;
    font-size: 12px;
}

/* EVENTS CARD */

.events {
    background: linear-gradient(
        160deg, orange, forestgreen, black
    );
}

.event-heading {
    text-align: center;
    color: royalblue;
    font-size: 19px;
    margin-top: 65px;
    margin-bottom: 35px;
}

.event-list {
    padding-left: 18px;
}

.event-list p {
    color: blanchedalmond;
    font-weight: bold;
    font-size: 14px;
    margin-bottom: 24px;
}

.event-art {
    position: absolute;
    bottom: 40px;
    left: 0;
    width: 100%;
    text-align: center;
    font-size: 36px;
    padding: 20px 0;
    background: linear-gradient(
        transparent, white, honeydew
    );
}

.event-footer {
    position: absolute;
    bottom: 12px;
    text-align: center;
    width: 100%;
    left: 0;
    color: fuchsia;
    font-size: 11px;
    font-weight: bold;
}

/* REGISTRATION CARD */

.registration {
    background: linear-gradient(
        145deg, gold, white, black
    );
}

.form-heading {
    color: rosybrown;
    font-size: 18px;
    margin-top: 15px;
    text-align: center;
}

.form-subtitle {
    color: darkorange;
    font-size: 12px;
    margin: 8px 0 18px;
    text-align: center;
}

#registrationForm input,
#registrationForm select {
    width: 100%;
    height: 36px;
    margin-bottom: 12px;
    border: 1px solid lightgrey;
    border-radius: 5px;
    padding: 8px;
    background: white;
    font-size: 12px;
    outline: none;
}

.submit-btn {
    display: block;
    background: darkblue;
    color: white;
    padding: 12px 25px;
    margin: 12px auto;
    border-radius: 5px;
    box-shadow: 0 3px 4px black;
}

.form-footer {
    text-align: center;
    color: teal;
    font-size: 11px;
    font-weight: bold;
    margin-top: 12px;
}

/* FOOTER */

footer {
    text-align: center;
    color: black;
    font-size: 12px;
    margin-top: 20px;
}

/* RESPONSIVE DESIGN */

@media (max-width: 1050px) {
    .container {
        flex-wrap: wrap;
    }

    .phone {
        width: 320px;
    }
}

@media (max-width: 350px) {
    .phone {
        width: 100%;
        padding: 15px;
    }

    .main-heading {
        font-size: 20px;
    }
}

```

# OUTPUT:
<img width="1907" height="1078" alt="Screenshot 2026-12-11 113604" src="https://github.com/user-attachments/assets/e5513be5-e606-454f-a1e4-b819abc56274" />
<img width="1906" height="1022" alt="Screenshot 2026-12-11 113617" src="https://github.com/user-attachments/assets/69e7ea08-f534-4205-bba1-f6b66413abdc" />


# RESULT:
The program to design, develop and deploy a web application for event registration is completed successfully.
