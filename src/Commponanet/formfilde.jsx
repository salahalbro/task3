function Formfilde({ form, onchange }) {
  return (
    <form className="formfilde">
      <input
        type="text"
        name="fname"
        value={form.fname}
        onChange={onchange}
        placeholder="Enter your first name"
      />
      <input
        type="text"
        name="lname"
        value={form.lname}
        onChange={onchange}
        placeholder="Enter your last name"
      />
      <input
        type="number"
        name="phone"
        value={form.phone}
        onChange={onchange}
        placeholder="Enter your phone"
      />
      <input
        type="text"
        name="address"
        value={form.address}
        onChange={onchange}
        placeholder="Enter your address"
      />
    </form>
  );
}

export default Formfilde;
