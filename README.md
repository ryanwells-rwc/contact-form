# Frontend Mentor - Contact form solution

This is a solution to the [Contact form challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/contact-form--G-hYlqKJj). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- Complete the form and see a success toast message upon successful submission
- Receive form validation messages if:
  - A required field has been missed
  - The email address is not formatted correctly
- Complete the form only using their keyboard
- Have inputs, error messages, and the success message announced on their screen reader
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![](./screenshot.png)

### Links

- Solution URL: [GitHub](https://github.com/ryanwells-rwc/contact-form)
- Live Site URL: [Vercel](https://contact-form-flame-three.vercel.app/)

## My process

### Built with

- Semantic HTML5 markup
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library

### What I learned

I learned to use aria-invalid and aria-describedby to provide screen readers with information about the validity of form inputs.

```jsx
<label htmlFor="firstName">First Name <span className="asterisk">*</span></label>
<input type="text" id="firstName" name="firstName" value={formData.firstName} required
       onChange={handleChange} className={errors.firstName ? 'error-input' : ''}
       aria-invalid={errors.firstName ? 'true' : 'false'}
       aria-describedby={errors.firstName ? 'firstName-error' : undefined}/>
{errors.firstName && <p className="error" id="firstName-error">{errors.firstName}</p>}
```

### Continued development

I plan to continue learning about accessibility best practices, and to use 
tools like the wave browser extension to identify and fix accessibility issues in my code.

### AI Collaboration

I used the WebStorm agent, Junie, as both a tool for organizing the project 
development into manageable chunks, and as a teacher to help educate me about 
accessibility best practices and css subtleties. 

## Author

- Website - [Ryan Wells](https://ryanwells.io)
- Frontend Mentor - 
  [@ryanwells-rwc](https://www.frontendmentor.io/profile/ryanwells-rwc)
