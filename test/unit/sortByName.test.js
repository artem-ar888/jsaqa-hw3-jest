const sorting = require("../../app");

describe("Books names test suit", () => {
  it("Books names should be sorted in ascending order", () => {
    const input = [
      "Гарри Поттер",
      "Властелин Колец",
      "Волшебник изумрудного города",
    ];

    const expected = [
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ];
    
    expect(sorting.sortByName(input)).toEqual(expected);
  });

  test("Sorting does nothing with a list of idential books", () => {
    const input = [
      "1984",
      "1984",
      "1984"
    ];

    const expected = [...input];

    const output = sorting.sortByName(input);

    expect(output).toEqual(expected);
  });
});
