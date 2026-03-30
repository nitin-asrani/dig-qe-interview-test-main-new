class CheckboxesPage {
  get elements() {
    return {
      header: () => $("h3"),
      checkboxes: () => $$("#checkboxes input[type='checkbox']"), // all checkboxes
      checkbox: (num) => $(`#checkboxes input[type='checkbox']:nth-of-type(${num})`), // nth checkbox
    };
  }

  /**
   * Clicks a checkbox by its index after unchecking all
   * @param {number} num - 1-based index
   */
  async select(num) {
    await this.uncheckAll(); // uncheck all first
    const checkbox = await this.elements.checkbox(num);
    await checkbox.click();
  }

  /**
   * Unchecks all checked checkboxes
   */
  async uncheckAll() {
    const boxes = await this.elements.checkboxes();
    for (const box of boxes) {
      if (await box.isSelected()) {
        await box.click();
      }
    }
  }
}

export default new CheckboxesPage();