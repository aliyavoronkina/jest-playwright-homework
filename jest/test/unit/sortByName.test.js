const sorting = require("../../app"); // Выйти из test/unit на два уровня вверх

describe("Books names test suit", () => {
  // Исходный тест
  it("Books names should be sorted in ascending order", () => {
    expect(
      sorting.sortByName([
        "Гарри Поттер",
        "Властелин Колец",
        "Волшебник изумрудного города",
      ])
    ).toEqual([
      "Властелин Колец",
      "Волшебник изумрудного города",
      "Гарри Поттер",
    ]);
  });

  // ТЕСТ 2: Книги с одинаковыми названиями (ОБЯЗАТЕЛЬНО!)
  it("Books with same names should be sorted in order", () => {
    expect(
      sorting.sortByName([
        "Властелин Колец",
        "Властелин Колец",
      ])
    ).toEqual([
      "Властелин Колец",
      "Властелин Колец",
    ]);
  });

  // ТЕСТ 3: Пустой массив
  it("Empty array should return empty array", () => {
    expect(sorting.sortByName([])).toEqual([]);
  });

  // ТЕСТ 4: Одна книга
  it("Array with single book should return same array", () => {
    expect(sorting.sortByName(["Гарри Поттер"])).toEqual(["Гарри Поттер"]);
  });

  // ТЕСТ 5: Разный регистр букв
  it("Should handle case insensitive sorting", () => {
    expect(
      sorting.sortByName([
        "гарри поттер",
        "Властелин Колец",
        "ВОЛШЕБНИК изумрудного города",
      ])
    ).toEqual([
      "Властелин Колец",
      "ВОЛШЕБНИК изумрудного города",
      "гарри поттер",
    ]);
  });

  // ТЕСТ 6: Все ветки кода (nameA < nameB)
  it("Should handle nameA < nameB", () => {
    expect(sorting.sortByName(["А", "Б"])).toEqual(["А", "Б"]);
    expect(sorting.sortByName(["A", "B"])).toEqual(["A", "B"]);
  });

  // ТЕСТ 7: Все ветки кода (nameA > nameB)
  it("Should handle nameA > nameB", () => {
    expect(sorting.sortByName(["Б", "А"])).toEqual(["А", "Б"]);
    expect(sorting.sortByName(["B", "A"])).toEqual(["A", "B"]);
  });

  // ТЕСТ 8: Все ветки кода (nameA === nameB)
  it("Should handle nameA === nameB", () => {
    expect(sorting.sortByName(["А", "А"])).toEqual(["А", "А"]);
    expect(sorting.sortByName(["A", "A"])).toEqual(["A", "A"]);
  });

  // ТЕСТ 9: Английские названия
  it("Should sort English book names correctly", () => {
    expect(
      sorting.sortByName([
        "The Hobbit",
        "Harry Potter",
        "Lord of the Rings",
      ])
    ).toEqual([
      "Harry Potter",
      "Lord of the Rings",
      "The Hobbit",
    ]);
  });

  // ТЕСТ 10: Цифры в названиях
  it("Should sort books with numbers correctly", () => {
    expect(
      sorting.sortByName([
        "Book 2",
        "Book 10",
        "Book 1",
      ])
    ).toEqual([
      "Book 1",
      "Book 10",
      "Book 2",
    ]);
  });
});