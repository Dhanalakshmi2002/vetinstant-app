import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  getPets,
  createPet,
  toggleStatus,
} from "../features/pets/petSlice";
import Modal from "../components/Modal";
import { toast } from "react-toastify";
import "../styles/table.css";

const Pets = () => {
  const dispatch = useDispatch();
  const { list } = useSelector((s) => s.pets);

  const [modal, setModal] = useState(false);
  const [pet, setPet] = useState({ name: "", type: "" });
  const [search, setSearch] = useState("");

  useEffect(() => {
    dispatch(getPets());
  }, [dispatch]);

  const handleCreate = () => {
    dispatch(createPet({ ...pet, userId: 135943 }))
      .unwrap()
      .then(() => {
        toast.success("Pet Created");
        setModal(false);
      });
  };

  const filtered = list.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Pets</h2>

      <input
        placeholder="Search"
        onChange={(e) => setSearch(e.target.value)}
      />

      <button onClick={() => setModal(true)}>Add Pet</button>

      {modal && (
        <Modal onClose={() => setModal(false)}>
          <input
            placeholder="Name"
            onChange={(e) =>
              setPet({ ...pet, name: e.target.value })
            }
          />
          <input
            placeholder="Type"
            onChange={(e) =>
              setPet({ ...pet, type: e.target.value })
            }
          />
          <button onClick={handleCreate}>Submit</button>
        </Modal>
      )}

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Type</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {filtered.map((pet) => (
            <tr key={pet.id}>
              <td>{pet.name}</td>
              <td>{pet.type}</td>
              <td>
                <input
                  type="checkbox"
                  checked={pet.status}
                  onChange={() =>
                    dispatch(
                      toggleStatus({
                        id: pet.id,
                        status: !pet.status,
                      })
                    )
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Pets;