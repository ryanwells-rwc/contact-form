import './App.scss'

const App = () => {
  return (
    <main>
      <h1>Contact Us</h1>
      <form>
        <div className="input-group">
          <label htmlFor="firstName">First Name <span className="asterisk">*</span></label>
          <input type="text" id="firstName"/>
        </div>
        <div className="input-group">
          <label htmlFor="lastName">Last Name <span className="asterisk">*</span></label>
          <input type="text" id="lastName"/>
        </div>
        <div className="input-group">
          <label htmlFor="email">Email Address <span className="asterisk">*</span></label>
          <input type="email" id="email"/>
        </div>
        <fieldset>
          <legend>Query Type <span className="asterisk">*</span></legend>
          <div className="radio-group">
            <input type="radio" id="queryGeneral" name="queryType"/>
            <label htmlFor="queryGeneral">General Enquiry</label>
          </div>
          <div className="radio-group">
            <input type="radio" id="querySupport" name="queryType"/>
            <label htmlFor="querySupport">Support Request</label>
          </div>
        </fieldset>
        <div className="input-group">
          <label htmlFor="message">Message <span className="asterisk">*</span></label>
          <textarea id="message"/>
        </div>
        <div className="checkbox-group">
          <input type="checkbox" id="consent" name="consent"/>
          <label htmlFor="consent">I consent to being contacted by the team <span className="asterisk">*</span></label>
        </div>
        <button type="submit">Submit</button>
      </form>
    </main>
  )
}

export default App
