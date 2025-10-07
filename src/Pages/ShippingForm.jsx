import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBox } from "../store/boxFormDataSlice";

const COUNTRY_LIST = [
  { label: "Sweden", multipliers: 7.35 },
  { label: "China", multipliers: 11.53 },
  { label: "Brazil", multipliers: 15.63 },
  { label: "Australia", multipliers: 50.09 },
];

export const ShippingForm = () => {
  const [name, setName] = useState("");
  const [weight, setWeight] = useState("");
  const [color, setColor] = useState("#000");
  const [destination, setDestination] = useState("");
  const dispatch = useDispatch();
  const [error, setError] = useState("");

  function handleFormSubmission(e) {
    e.preventDefault();
    if (!name || !weight || !color || !destination) {
      setError("All fields are required");
      return;
    }
    if (weight <= 0) {
      setError("Weight cannot be negative or zero");
      setWeight(0);
      return;
    }
    setError("");
    const cost = weight * COUNTRY_LIST.filter((country) => country.label === destination)[0].multipliers;
    const formVal = {
      id: Date.now(),
      name,
      weight,
      color,
      destination,
      cost,
    };
    dispatch(addBox(formVal));

    //reset form
    setName("");
    setWeight("0");
    setColor("");
    setDestination("");
  }

  return (
    <div className="pt-36 flex flex-col w-full items-center">
      <h2 className="mb-8 font-bold text-white text-xl">Box Shipping Form</h2>
      {error && <p className="text-red-400">{error}</p>}
      <form className="flex flex-col gap-y-10 w-1/2" onSubmit={handleFormSubmission}>
        <div>
          <label className="label">Receiver name</label>
          <input required value={name} type="text" onChange={(e) => setName(e.target.value)} className="input-field" />
        </div>

        <div>
          <label className="label">Weight</label>
          <input required value={weight} type="number" onChange={(e) => setWeight(e.target.value)} className="input-field" />
        </div>

        <div>
          <label className="label">Box color</label>
          <div className="flex w-full">
            <input required value={color} type="color" onChange={(e) => setColor(e.target.value)} className="color-field" />
            <input type="text" value={color} onChange={(e) => setColor(e.target.value)} placeholder="#ff0000" className="input-field"/>
          </div>
        </div>

        <div>
          <select required placeholder="Choose Destination" className="input-field" value={destination} onChange={(e) => setDestination(e.target.value)}>
            <option value="">Choose Destination</option>
            {COUNTRY_LIST.map((item) => (
              <option
                key={item.label}
                className="bg-slate-600 p-0 text-white"
                value={item.label}
              >
                {item.label}
              </option>
            ))}
          </select>
        </div>

        <button className="bg-slate-300 px-2 py-1 rounded-xl">Save</button>
      </form>
    </div>
  );
};
