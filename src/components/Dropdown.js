import { useEffect, useRef, useState } from "react";
import { FiChevronDown, FiSearch } from "react-icons/fi";

// A list box that also works with the arrow keys, Enter, Escape and typing.
// The id goes on the outer div because Crio's tests look for div#state and div#city.
function Dropdown({ id, label, options, value, onChange, disabled, isLoading }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const listRef = useRef(null);
  const typed = useRef({ text: "", time: 0 });

  // Keeps the highlighted option in view inside the list
  useEffect(() => {
    if (!isOpen) return;
    const option = listRef.current.children[activeIndex];
    if (option) option.scrollIntoView({ block: "nearest" });
  }, [isOpen, activeIndex]);

  const open = () => {
    setActiveIndex(Math.max(options.indexOf(value), 0));
    setIsOpen(true);
  };

  const select = (option) => {
    if (option) onChange(option);
    setIsOpen(false);
  };

  // Jumps to the first option that starts with the letters typed quickly in a row
  const jumpTo = (letter) => {
    const now = Date.now();
    const isSameWord = now - typed.current.time < 800;
    const text = (isSameWord ? typed.current.text : "") + letter.toLowerCase();
    typed.current = { text, time: now };

    const index = options.findIndex((option) =>
      option.toLowerCase().startsWith(text)
    );
    if (index >= 0) setActiveIndex(index);
    setIsOpen(true);
  };

  const handleKeyDown = (event) => {
    const { key } = event;
    const isTypingSpace = key === " " && Date.now() - typed.current.time < 800;

    if (key === "ArrowDown" || key === "ArrowUp") {
      event.preventDefault();
      if (!isOpen) {
        open();
      } else {
        const next = activeIndex + (key === "ArrowDown" ? 1 : -1);
        setActiveIndex(Math.min(Math.max(next, 0), options.length - 1));
      }
    } else if (key === "Escape") {
      setIsOpen(false);
    } else if (key.length === 1 && (key !== " " || isTypingSpace)) {
      event.preventDefault();
      jumpTo(key);
    } else if (isOpen && (key === "Enter" || key === " ")) {
      event.preventDefault();
      select(options[activeIndex]);
    }
  };

  const listId = `${id}-list`;

  return (
    <div id={id} className="dropdown">
      <button
        type="button"
        role="combobox"
        aria-label={label}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listId}
        aria-activedescendant={
          isOpen && options.length > 0 ? `${id}-${activeIndex}` : undefined
        }
        className={value ? "dropdown-button" : "dropdown-button empty"}
        disabled={disabled}
        onClick={() => (isOpen ? setIsOpen(false) : open())}
        onKeyDown={handleKeyDown}
        onBlur={() => setIsOpen(false)}
      >
        <FiSearch aria-hidden="true" />
        <span>{value || (isLoading ? "Loading..." : label)}</span>
        <FiChevronDown aria-hidden="true" />
      </button>
      {isOpen && (
        // Without preventDefault, a press on the list would blur the button and close it
        <ul
          id={listId}
          ref={listRef}
          role="listbox"
          aria-label={label}
          onMouseDown={(event) => event.preventDefault()}
        >
          {options.map((option, index) => (
            <li
              key={option}
              id={`${id}-${index}`}
              role="option"
              aria-selected={option === value}
              className={index === activeIndex ? "active" : ""}
              onClick={() => select(option)}
            >
              {option}
            </li>
          ))}
          {options.length === 0 && (
            <li role="option" aria-selected="false" aria-disabled="true">
              {isLoading ? "Loading..." : "Nothing to choose from"}
            </li>
          )}
        </ul>
      )}
    </div>
  );
}

export default Dropdown;
