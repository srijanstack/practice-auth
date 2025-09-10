export function Form() {
  return (
    <>
      <div className="h-[60vh] w-[25vw] bg-purple-700 rounded-2xl pl-3">
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Enter Username</legend>
          <input
            type="text"
            className="input focus:outline-0  rounded-3xl"
            placeholder="Type here"
          />
        </fieldset>
        <input type="password" className="input validator" required placeholder="Password" minlength="8" 
  pattern="(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}" 
  title="Must be more than 8 characters, including number, lowercase letter, uppercase letter" />
<p className="validator-hint">
  Must be more than 8 characters, including
  <br/>At least one number
  <br/>At least one lowercase letter
  <br/>At least one uppercase letter
</p>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">Enter Email</legend>
          <input className="input validator focus:outline-0 rounded-3xl" type="email" required placeholder="mail@site.com" />
        </fieldset>
        <fieldset className="fieldset">
          <legend className="fieldset-legend">State</legend>
          <input className="input validator focus:outline-0 rounded-3xl" type="email" required placeholder="mail@site.com" />
        </fieldset>
      </div>
    </>
  );
}
