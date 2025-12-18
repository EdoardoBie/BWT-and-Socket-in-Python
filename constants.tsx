
import { SuffixArrayAlgorithm, LanguagePerformance, TkinterMethod } from './types';

export const SUFFIX_ALGORITHMS: SuffixArrayAlgorithm[] = [
  { name: 'SA-IS (Nong, Zhang, Chan, 2009)', complexity: 'O(n)', language: 'C', notes: 'Uno dei più veloci in pratica e teoria' },
  { name: 'DC3 / Kärkkäinen-Sanders', complexity: 'O(n)', language: 'C', notes: 'Molto performante' },
  { name: 'DivSufSort (Yuta Mori)', complexity: 'O(n log n)', language: 'C/C++', notes: 'Considerato il più veloce in pratica' }
];

export const LANGUAGE_PERFORMANCE: LanguagePerformance[] = [
  { language: 'C/C++', performance: 100, label: 'Massima efficienza (DivSufSort, SA-IS)' },
  { language: 'Rust', performance: 95, label: 'Efficienza simile al C' },
  { language: 'Java', performance: 60, label: 'Ottimo grazie a JIT' },
  { language: 'Python', performance: 5, label: 'Decine o centinaia di volte più lento' }
];

export const TKINTER_METHODS: TkinterMethod[] = [
  { name: 'Tk()', description: 'Crea la finestra principale' },
  { name: 'Frame()', description: 'Contenitore per organizzare widget' },
  { name: 'Label()', description: 'Etichetta di testo' },
  { name: 'Entry()', description: 'Campo di input testuale' },
  { name: 'Button()', description: 'Pulsante cliccabile' },
  { name: 'Text()', description: 'Area di testo multilinea' },
  { name: 'Style()', description: 'Gestisce gli stili dei widget' },
  { name: 'ScrolledText()', description: 'Area di testo con scrollbar automatica' },
  { name: 'messagebox', description: 'Finestre di dialogo (errori, avvisi)' }
];

export const BIBLIOGRAPHY = [
  {
    title: "A block-sorting lossless data compression algorithm",
    author: "M. Burrows and D. J. Wheeler",
    year: "1994",
    source: "SRC Research Report 124, Digital Systems Research Center"
  },
  {
    title: "Two Efficient Algorithms for Linear Time Suffix Array Construction",
    author: "G. Nong, S. Zhang, and W. H. Chan",
    year: "2009",
    source: "IEEE Transactions on Computers"
  },
  {
    title: "Python 3.12 Documentation: socket module",
    author: "Python Software Foundation",
    year: "2024",
    source: "docs.python.org/3/library/socket.html"
  },
  {
    title: "Python 3.12 Documentation: tkinter module",
    author: "Python Software Foundation",
    year: "2024",
    source: "docs.python.org/3/library/tkinter.html"
  },
  {
    title: "Libdivsufsort Project Documentation",
    author: "Yuta Mori",
    year: "2023",
    source: "GitHub: y-256/libdivsufsort"
  }
];

export const PYTHON_CODE_BWT = `import time

def trasformata_burrows_wheeler(stringa: str):
    s = stringa + "$"
    n = len(s)
    # Creazione delle rotazioni
    rotazioni = [s[i:] + s[:i] for i in range(n)]
    # Ordinamento lessicografico
    rotazioni.sort()
    # Estrazione dell'ultima colonna
    trasformata = "".join(rotazione[-1] for rotazione in rotazioni)
    return trasformata

if __name__ == "__main__":
    line = "Test input data"
    t1 = time.time()
    result = trasformata_burrows_wheeler(line)
    t2 = time.time()
    print(f"Tempo finale: {t2-t1:.6f}s")`;

export const PYTHON_CODE_SERVER = `import socket
import bwt

HOST = "127.0.0.1"
PORT = 65432

with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
    s.bind((HOST, PORT))
    s.listen()
    print(f"Server in ascolto su {HOST}:{PORT}")
    conn, addr = s.accept()
    with conn:
        print(f"Connesso da {addr}")
        while True:
            data = conn.recv(1024)
            if not data:
                break
            bwt_string = bwt.trasformata_burrows_wheeler(data.decode())
            conn.sendall(str(bwt_string).encode())`;
