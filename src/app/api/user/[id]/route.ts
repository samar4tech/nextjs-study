import { persons } from "../../data";

export const GET = async (
  _request: Request,
  { params }: { params: { id: number } }
) => {
  const { id } = params;
  const selectedPerson = persons?.find((elem) => elem?.id === Number(id));
  return Response.json(selectedPerson);
};

export const PATCH = async (
  request: Request,
  { params }: { params: { id: number } }
) => {
  const { id } = params;
  const body = await request.json();
  const selectedPersonIndex = persons?.findIndex(
    (elem) => elem?.id === Number(id)
  );
  persons[selectedPersonIndex].bio = body.bio;
  persons[selectedPersonIndex].name = body.name;
  persons[selectedPersonIndex].language = body.language;
  persons[selectedPersonIndex].version = body.version;

  return Response.json(persons[selectedPersonIndex]);
};

export const DELETE = async (
  request: Request,
  { params }: { params: { id: number } }
) => {
  const { id } = params;

  const selectedPersonIndex = persons?.findIndex(
    (elem) => elem.id !== Number(id)
  );

  persons.splice(selectedPersonIndex, 1);

  return Response.json(persons, {
    statusText: "Person Deleted Successfully",
    status: 200,
  });
};
