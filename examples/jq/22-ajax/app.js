const data = JSON.stringify({ name: "Alex", course: "CSE" });
const file = new Blob([data], { type: "application/json" });
const url = URL.createObjectURL(file);
$.getJSON(url)
  .done(student => {
    $("#details").text(student.name + " · " + student.course);
    console.log(student.name);
  })
  .fail((xhr, state) => {
    $("#details").text("Could not read JSON");
    console.error(state);
  })
  .always(() => URL.revokeObjectURL(url));
