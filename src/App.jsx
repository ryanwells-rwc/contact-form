import './App.scss'
import iconSuccess from './assets/icons/icon-success-check.svg'
import {useState} from "react";

const initialFormData = {
  firstName: '',
  lastName: '',
  email: '',
  queryType: '',
  message: '',
  consent: false,
};

const App = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const {name, value, type, checked} = e.target;
    if (errors[name]) {
      setErrors(prevErrors => ({
        ...prevErrors,
        [name]: ''
      }));
    }

    setFormData(prevData => ({
      ...prevData,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {}

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'First name is required';
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.queryType) {
      newErrors.queryType = 'Please select a query type';
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    }

    if (!formData.consent) {
      newErrors.consent = 'To submit this form, please consent to being contacted';
    }

    if (Object.keys(newErrors).length > 0) {
      const fieldOrder = [
        'firstName',
        'lastName',
        'email',
        'queryType',
        'message',
        'consent'
      ];
      fieldOrder.find((field) => {
        if (newErrors[field]) {
          const targetId = field === 'queryType' ? 'queryGeneral' : field;
          document.getElementById(targetId)?.focus();
          return true;
        }
        return false;
      });
      setErrors(newErrors);
    } else {
      setIsSubmitted(true);
      setErrors({});
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setFormData(initialFormData);
    }
  };

  return (
    <main>
      {isSubmitted && (
        <div className="toast" role="status">
          <div className="toast-header-container">
            <img src={iconSuccess} alt=""/>
            <h2>Message Sent!</h2>
          </div>
          <p className="toast-body">Thanks for completing the form. We'll be in touch soon!</p>
        </div>
      )}
      <h1>Contact Us</h1>
      <form noValidate onSubmit={handleSubmit}>
        <div className="names-row">
          <div className="input-group">
            <label htmlFor="firstName">First Name <span className="asterisk">*</span></label>
            <input type="text" id="firstName" name="firstName" value={formData.firstName} required
                   onChange={handleChange} className={errors.firstName ? 'error-input' : ''}
                   aria-invalid={errors.firstName ? 'true' : 'false'}
                   aria-describedby={errors.firstName ? 'firstName-error' : undefined}/>
            {errors.firstName && <p className="error" id="firstName-error" role="alert">{errors.firstName}</p>}
          </div>
          <div className="input-group">
            <label htmlFor="lastName">Last Name <span className="asterisk">*</span></label>
            <input type="text" id="lastName" name="lastName" value={formData.lastName} required onChange={handleChange}
                   className={errors.lastName ? 'error-input' : ''} aria-invalid={errors.lastName ? 'true' : 'false'}
                   aria-describedby={errors.lastName ? 'lastName-error' : undefined}/>
            {errors.lastName && <p className="error" id="lastName-error" role="alert">{errors.lastName}</p>}
          </div>
        </div>
        <div className="input-group">
          <label htmlFor="email">Email Address <span className="asterisk">*</span></label>
          <input type="email" id="email" name="email" value={formData.email} required onChange={handleChange}
                 className={errors.email ? 'error-input' : ''} aria-invalid={errors.email ? 'true' : 'false'}
                 aria-describedby={errors.email ? 'email-error' : undefined}/>
          {errors.email && <p className="error" id="email-error" role="alert">{errors.email}</p>}
        </div>
        <fieldset>
          <legend>Query Type <span className="asterisk">*</span></legend>
          <div className="radio-options">
            <label className="radio-group" htmlFor="queryGeneral">
            <input type="radio" id="queryGeneral" name="queryType" value="general"
                   checked={formData.queryType === 'general'} required onChange={handleChange}
                   aria-invalid={errors.queryType ? 'true' : 'false'}
                   aria-describedby={errors.queryType ? 'queryType-error' : undefined}/>
            <span>General Enquiry</span>
          </label>
            <label className="radio-group" htmlFor="querySupport">
              <input type="radio" id="querySupport" name="queryType" value="support"
                     checked={formData.queryType === 'support'} required onChange={handleChange}
                     aria-invalid={errors.queryType ? 'true' : 'false'}
                     aria-describedby={errors.queryType ? 'queryType-error' : undefined}/>
              <span>Support Request</span>
            </label>
          </div>
          {errors.queryType && <p className="error" id="queryType-error" role="alert">{errors.queryType}</p>}
        </fieldset>
        <div className="input-group">
          <label htmlFor="message">Message <span className="asterisk">*</span></label>
          <textarea id="message" name="message" value={formData.message} required onChange={handleChange}
                    className={errors.message ? 'error-input' : ''} aria-invalid={errors.message ? 'true' : 'false'}
                    aria-describedby={errors.message ? 'message-error' : undefined}/>
          {errors.message && <p className="error" id="message-error" role="alert">{errors.message}</p>}
        </div>
        <div className="checkbox-group">
          <input type="checkbox" id="consent" name="consent" checked={formData.consent} required
                 onChange={handleChange} aria-invalid={errors.consent ? 'true' : 'false'}
                 aria-describedby={errors.consent ? 'consent-error' : undefined}/>
          <label htmlFor="consent">I consent to being contacted by the team <span className="asterisk">*</span></label>
        </div>
        {errors.consent && <p className="error" id="consent-error" role="alert">{errors.consent}</p>}
        <button type="submit">Submit</button>
      </form>
    </main>
  )
}

export default App
