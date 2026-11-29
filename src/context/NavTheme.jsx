import { createContext, useContext, useEffect, useState } from "react";

// Lets each page declare whether the area behind the navbar is dark ("ink")
// or light ("cream") so the navbar can flip its text colour for readability.
const NavThemeContext = createContext({ tone: "cream", setTone: () => {} });

export function NavThemeProvider({ children }) {
  const [tone, setTone] = useState("cream");
  return (
    <NavThemeContext.Provider value={{ tone, setTone }}>
      {children}
    </NavThemeContext.Provider>
  );
}

export function useNavTheme() {
  return useContext(NavThemeContext);
}

// Convenience: call at the top of a page to set the navbar tone on mount.
export function useSetNavTone(tone) {
  const { setTone } = useNavTheme();
  useEffect(() => {
    setTone(tone);
  }, [tone, setTone]);
}
