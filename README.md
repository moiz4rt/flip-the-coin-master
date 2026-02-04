# 🪙 Coin Flip Animation – CSS 3D & JavaScript

This project is a simple **coin flip animation** built with **HTML, CSS and JavaScript**, created as a learning exercise inspired by challenges from **Frontend Mentor** and **DevChallenges**.

The main goal of this project was **not visual complexity**, but understanding how **CSS 3D transforms**, **animations**, and **JavaScript event control** work together in a real scenario.

---

## 🎯 Project Goals

- Practice **CSS 3D transforms** (`rotateY`, `translateZ`, `perspective`)
- Understand how **front and back faces** work in 3D space
- Simulate a **physical object** (a coin with thickness)
- Control animations and timing with **JavaScript**
- Improve reasoning and debugging instead of relying on trial and error

---

## 🧠 What I Learned

### CSS 3D Fundamentals
- How `perspective` affects depth perception
- Why `transform-style: preserve-3d` is required for nested 3D elements
- How `backface-visibility: hidden` prevents mirrored faces
- How to separate faces on the **Z-axis** using `translateZ`
- How to create a visible **edge (thickness)** between front and back faces

### Layout vs 3D Transformations
- CSS layout rules still apply even when working with 3D transforms
- Structural selectors like `:last-child` can affect absolutely positioned elements
- DOM structure is more important than visual intention for CSS selectors

### JavaScript & Animation Control
- Handling user interaction with `addEventListener`
- Controlling animation flow with `setTimeout`
- Understanding why JavaScript has no real “sleep”
- Managing UI state without unnecessary page reloads
- Debugging silent errors using the browser console

---

## ⚙️ How It Works

- The coin is composed of:
  - A **front face**
  - A **back face**
  - A **side edge** to simulate thickness
- The rotation is done using `rotateY(180deg)`
- Faces are positioned in 3D space using `translateZ`
- JavaScript controls:
  - When the animation starts
  - When the result (Heads or Tails) is shown
  - The interaction flow between clicks

---

## 🛠 Technologies Used

- HTML5
- CSS3 (3D Transforms & Animations)
- Vanilla JavaScript

No frameworks or libraries were used to keep the focus on fundamentals.

---

## 🚀 Possible Improvements

- Improve accessibility (keyboard support, reduced motion)
- Replace time-based logic with `animationend` events
- Add sound synchronized with the animation
- Improve mobile interaction (tap instead of hover)
- Add lighting or shadow effects during rotation

---

## 📚 Personal Notes

This project helped me slow down and understand the **why behind each step**, instead of just making things work.

The focus was on **deep learning**, experimentation, and solving real frontend problems that appear in day-to-day development.
