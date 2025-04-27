export function getInitials(name = "") {
    if (!name) return "";
  
    const words = name.trim().split(/\s+/); // split by spaces
    if (words.length === 1) {
      return words[0][0]?.toUpperCase() || "";
    }
    
    const first = words[0][0]?.toUpperCase() || "";
    const last = words[words.length - 1][0]?.toUpperCase() || "";
  
    return first + last;
  }
  