import { useEffect, useState, useRef } from "react";
import API_URL_CONFIG from "./api";
import { useTranslation } from "react-i18next";
import Player from "@vimeo/player";

const API_URL = API_URL_CONFIG || "https://jomabasto-backend.onrender.com";

const COLECOES_2027 = [
  { id: "tenis", imagem: "/images/colecoes-2027/challenge-woman.jpg", alt: "Challenge Woman" },
  { id: "homem-caminhada", imagem: "/images/colecoes-2027/explorer-man.jpg", alt: "Explorer Man" },
  { id: "crianca", imagem: "/images/colecoes-2027/kids-junior.jpg", alt: "Kids Junior" },
  { id: "running", imagem: "/images/colecoes-2027/running-2027.jpg", alt: "Running 2027" },
  { id: "basquetebol", imagem: "/images/colecoes-2027/basket-2027.jpg", alt: "Basket 2027" },
  { id: "voleibol", imagem: "/images/colecoes-2027/volley-2027.jpg", alt: "Volley 2027" },
  { id: "textil", imagem: "/images/colecoes-2027/training-2027.jpg", alt: "Training 2027" },
  { id: "acessorios", imagem: "/images/colecoes-2027/accesorios-tw27.jpg", alt: "Acessórios TW27" }
];
const getHighQualityImage = (url) => {
  if (typeof url !== "string") return url;
  return url.replace(/_large\.jpg$/i, ".jpg");
};

const getListingImage = (url) => {
  if (typeof url !== "string") return url;
  if (/_large\.jpg$/i.test(url)) return url;
  return url.replace(/\.jpg$/i, "_large.jpg");
};


import ReactGA from "react-ga4";

import {

  FiSearch,

  FiHeart,

  FiShoppingBag,

  FiUser,

  FiTruck,

  FiPackage,

  FiRefreshCw,

  FiShield,

  FiMail,

  FiPhone,

  FiMenu

} from "react-icons/fi";

import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";

import "./App.css";
import AuthModal from "./components/AuthModal";

import Categories from "./components/Categories";



import {

  FaFacebookF,

  FaInstagram,

  FaYoutube,

  FaTiktok,

  FaHeart

} from "react-icons/fa";



export default function App() {

  const { t, i18n } = useTranslation();

  const [languageMenuOpen, setLanguageMenuOpen] = useState(false);

  const languageFlags = {
    pt: <img src="https://flagcdn.com/w40/pt.png" alt="Português" width="24" height="16" />,
    fr: <img src="https://flagcdn.com/w40/fr.png" alt="Fran&ccedil;ais" width="24" height="16" />,
    de: <img src="https://flagcdn.com/w40/de.png" alt="Deutsch" width="24" height="16" />,
    es: <img src="https://flagcdn.com/w40/es.png" alt="Espa&ntilde;ol" width="24" height="16" />,
    en: <img src="https://flagcdn.com/w40/gb.png" alt="English" width="24" height="16" />
  };

  const currentLanguage = (i18n.resolvedLanguage || i18n.language || "pt").split("-")[0];

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    setLanguageMenuOpen(false);
  };

  const navigate = useNavigate();

  const isHomePage = window.location.pathname === "/";

  // STATES

  const getCategoryFromUrl = () => {

    const pathParts = window.location.pathname

      .split("/")

      .filter(Boolean);



    if (pathParts.length >= 2) {

      return `${pathParts[0]}-${pathParts.slice(1).join("-")}`.toLowerCase();

    }



    if (pathParts.length === 1) {

      return pathParts[0].toLowerCase();

    }



    return new URLSearchParams(window.location.search).get("categoria") || "all";

  };



  const [category, setCategory] = useState(getCategoryFromUrl());
  const [activeInfoModal, setActiveInfoModal] = useState(null);
  const [trailVideoLoaded, setTrailVideoLoaded] = useState(false);
  const trailVideoFrameRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(max-width: 768px)").matches) return;

    let active = true;
    let player;

    const timer = window.setInterval(() => {
      if (!trailVideoFrameRef.current || player) return;

      player = new Player(trailVideoFrameRef.current);

      player.on("playing", () => {
        if (active) setTrailVideoLoaded(true);
      });

      player.on("error", (error) => {
        console.error("Erro no vídeo Trail do Vimeo:", error);
      });

      window.clearInterval(timer);
    }, 250);

    return () => {
      active = false;
      window.clearInterval(timer);
      if (player) player.destroy().catch(() => {});
    };
  }, []);

  const [subCategory, setSubCategory] = useState("");
const [filterSize, setFilterSize] = useState("");
const [priceFilter, setPriceFilter] = useState("");
const [priceFilterOpen, setPriceFilterOpen] = useState(false);
const [promoFilter, setPromoFilter] = useState("");
const [promoFilterOpen, setPromoFilterOpen] = useState(false);
const [sortOption, setSortOption] = useState("");
const [sortOpen, setSortOpen] = useState(false);
const [sizeFilterOpen, setSizeFilterOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [searchOpen, setSearchOpen] = useState(false);

  const [products, setProducts] = useState([]);
  const [draggedProductId, setDraggedProductId] = useState(null);



  const productsRef = useRef(null);

  const firstProductRef = useRef(null);



  const produtosPromocao = products.filter(

  (p) => p.promocao === true

).slice(0, 6);



  const [selectedProduct, setSelectedProduct] = useState(null);

  const [showForm, setShowForm] = useState(false);
  const [showJomaImporter, setShowJomaImporter] = useState(false);
  const [jomaImportText, setJomaImportText] = useState("");
  const [jomaImportResult, setJomaImportResult] = useState(null);
  const [jomaImportLoading, setJomaImportLoading] = useState(false);

  useEffect(() => {
    const receberProdutoJoma = (event) => {
      if (
        event.source !== window ||
        event.origin !== window.location.origin ||
        event.data?.origem !== "JOMABASTO_EXTENSION" ||
        event.data?.tipo !== "PRODUTO_JOMA_RECEBIDO"
      ) return;

      const produto = event.data.produto;
      if (!produto || !produto.referencia || !produto.nome) return;

      const precoRevendedor = Number(produto.precoRevendedor);
      if (!Number.isFinite(precoRevendedor) || precoRevendedor < 0) {
        setJomaImportResult({ erro: "O preço de revendedor não foi identificado." });
        return;
      }

      const tamanhosComStock = Array.isArray(produto.tamanhos)
        ? produto.tamanhos
        : [];

      const produtoImportar = {
        name: produto.nome,
        reference: produto.referencia,
        description: produto.descricao || "",
        precoRevendedor,
        price: Number(produto.precoVendaSugerido) ||
          Math.round(precoRevendedor * 2 * 100) / 100,
        images: Array.isArray(produto.imagens)
          ? produto.imagens.filter(url => typeof url === "string" && url.startsWith("https://")).slice(0, 4)
          : [],
        sizes: tamanhosComStock.map(item => String(item.tamanho)),
        stockBySize: tamanhosComStock.map(item => ({
          size: String(item.tamanho),
          stock: Number(item.stock) || 0
        })),
        category: ""
      };

      setJomaImportText("");
      setJomaImportResult({
        produtos: [produtoImportar],
        criados: [],
        erros: []
      });
      setShowJomaImporter(true);
    };

    window.addEventListener("message", receberProdutoJoma);
    return () => window.removeEventListener("message", receberProdutoJoma);
  }, []);

  const [logged, setLogged] = useState(false);

  const [showLogin, setShowLogin] = useState(false);

  const [showAccount, setShowAccount] = useState(false);

  const [orders, setOrders] = useState([]);

  const [activeImage, setActiveImage] = useState(0);
  const [cardImageIndexes, setCardImageIndexes] = useState({});
  const [mobileThumbnailsOpen, setMobileThumbnailsOpen] = useState({});

  const handleLogout = () => {

  localStorage.removeItem("token");

  localStorage.removeItem("user");

setLogged(false);

  setUser(null);

  setIsAdmin(false);

  setShowAccount(false);

};

const [user, setUser] = useState(null);

const [isAdmin, setIsAdmin] = useState(false);

const [ordemColecoes, setOrdemColecoes] = useState(
  COLECOES_2027.map(colecao => colecao.id)
);
const [colecaoArrastada, setColecaoArrastada] = useState(null);
const colecaoArrastadaRef = useRef(false);

useEffect(() => {
  let ativo = true;

  fetch(`${API_URL}/colecoes/ordem`)
    .then(resposta => {
      if (!resposta.ok) throw new Error("Não foi possível carregar a ordem.");
      return resposta.json();
    })
    .then(dados => {
      if (ativo && Array.isArray(dados.ordem)) {
        setOrdemColecoes(dados.ordem);
      }
    })
    .catch(erro => {
      console.error("Erro ao carregar ordem das coleções:", erro);
    });

  return () => {
    ativo = false;
  };
}, []);

const [showRegister, setShowRegister] = useState(false);

const [showForgotPassword, setShowForgotPassword] = useState(false);

const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");

const [registerName, setRegisterName] = useState("");

const [registerEmail, setRegisterEmail] = useState("");

const [registerPassword, setRegisterPassword] = useState("");

const [registerTelefone, setRegisterTelefone] = useState("");

const [registerMorada, setRegisterMorada] = useState("");

const [registerCodigoPostal, setRegisterCodigoPostal] = useState("");

const [registerLocalidade, setRegisterLocalidade] = useState("");

const [registerNif, setRegisterNif] = useState("");

const [email, setEmail] = useState("");

const [password, setPassword] = useState("");



useEffect(() => {

  localStorage.removeItem("products");



  const token = localStorage.getItem("token");

  const user = JSON.parse(localStorage.getItem("user"));



  if (token) {

    setLogged(true);

  }



  if (user) {

    setUser(user);

    setIsAdmin(user.role === "admin");

  }

}, []);



const register = async () => {

  try {

    const res = await fetch("https://jomabasto-backend.onrender.com/auth/register", {

  method: "POST",

  headers: {

    "Content-Type": "application/json",

  },

  body: JSON.stringify({

    name: registerName,

    email: registerEmail,

    password: registerPassword,

    telefone: registerTelefone,

    morada: registerMorada,

    codigoPostal: registerCodigoPostal,

    localidade: registerLocalidade,

    nif: registerNif,

  }),

});



    const json = await res.json();



    alert(json.message);



    if (res.ok) {

      setShowRegister(false);

      setRegisterName("");

      setRegisterEmail("");

      setRegisterPassword("");

    }



  } catch (err) {

    console.error("ERRO REGISTO:", err);

    alert("Erro no registo");

  }

};



const login = async () => {

  try {

    const res = await fetch(`${import.meta.env.VITE_API_URL || "https://jomabasto-backend.onrender.com"}/auth/login`, {

      method: "POST",

      headers: { "Content-Type": "application/json" },

      body: JSON.stringify({ email, password }),

    });



    const json = await res.json();



    console.log("LOGIN RESPOSTA:", json);



    if (!res.ok) {

      alert(json.message || "Erro no login");

      return;

    }



    // GUARDAR TOKEN

    localStorage.setItem("token", json.token);

    localStorage.setItem("user", JSON.stringify(json.user));



    setLogged(true);

    setShowLogin(false);

    setUser(json.user);

    setIsAdmin(json.user.role === "admin");



  } catch (err) {

    console.error("ERRO LOGIN:", err);

    alert("Erro no login");

  }

};



const forgotPassword = async () => {
  try {
    const res = await fetch("https://jomabasto-backend.onrender.com/auth/forgot-password", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: forgotPasswordEmail }),
    });

    const json = await res.json();

    if (!res.ok) {
      alert(json.message || "Erro na recupera??o da palavra-passe");
      return;
    }

    alert(json.message || "Verifique o seu email.");
    setForgotPasswordEmail("");
    setShowForgotPassword(false);
  } catch (err) {
    console.error("ERRO RECUPERA??O:", err);
    alert("Erro ao pedir recupera??o da palavra-passe");
  }
};

const loadOrders = async () => {

  try {

    const token = localStorage.getItem("token");



    const res = await fetch(

      `${import.meta.env.VITE_API_URL || "https://jomabasto-backend.onrender.com"}/my-orders`,

      {

        headers: {

          Authorization: `Bearer ${token}`,

        },

      }

    );



    const data = await res.json();



    setOrders(Array.isArray(data) ? data : []);



  } catch (err) {

    console.error("Erro encomendas:", err);

  }

};




  // TAMANHO

  const [selectedSize, setSelectedSize] = useState(null);



  // CARRINHO

  const [cart, setCart] = useState([]);

  const [favorites, setFavorites] = useState([]);

  const [showFavorites, setShowFavorites] = useState(false);

  useEffect(() => {

  const savedCart = localStorage.getItem("cart");



  if (savedCart) {

    setCart(JSON.parse(savedCart));

  }

}, []);

useEffect(() => {

  localStorage.setItem("cart", JSON.stringify(cart));

}, [cart]);

  const [cartOpen, setCartOpen] = useState(false);
  const [cupaoAtivo, setCupaoAtivo] = useState(false);
  const [codigoCupao, setCodigoCupao] = useState(() => sessionStorage.getItem("codigoCupao") || "");
  const [cupaoValidado, setCupaoValidado] = useState(null);
  const [cupaoErro, setCupaoErro] = useState("");
  const [aValidarCupao, setAValidarCupao] = useState(false);
  useEffect(() => {
    fetch(`${API_URL}/coupon-status`)
      .then((res) => {
        if (!res.ok) throw new Error("Campanha indisponível");
        return res.json();
      })
      .then((data) => setCupaoAtivo(data.ativo === true))
      .catch(() => setCupaoAtivo(false));
  }, []);

const [mobileMenu, setMobileMenu] = useState(false);
  const [seguirOpen, setSeguirOpen] = useState(false);



const selectCategory = (category) => {

  setCategory(category);
  setSubCategory("");
  setFilterSize("");
  setPriceFilter("");
  setPromoFilter("");



  const parts = category.split("-");

  if (parts.length >= 2) {

    navigate("/" + parts[0] + "/" + parts.slice(1).join("-"), { replace: false });

  }



  setTimeout(() => {

    productsRef.current?.scrollIntoView({

      behavior: "smooth",

      block: "start",

    });

  }, 100);

};



const selectMobileCategory = (category, e) => {

  selectCategory(category);



  const details = e.currentTarget.closest("details");



  if (details) {

    details.removeAttribute("open");

  }



  setMobileMenu(false);

};



  const openGallery = (product) => {

    window.fbq?.("track", "ViewContent", {
      content_ids: [String(product._id)],
      content_type: "product",
      content_name: product.name,
      value: Number(product.promoPrice ?? product.price),
      currency: "EUR"
    });

    setSelectedProduct(product);

    setActiveImage(0);

    setSelectedSize(null);

  };



  const toggleFavorite = (product) => {

  setFavorites((prev) => {

    const exists = prev.find((p) => p._id === product._id);



    if (exists) {

      return prev.filter((p) => p._id !== product._id);

    }



    return [...prev, product];

  });

};



  const removeFromCart = (index) => {

    setCart(cart.filter((_, i) => i !== index));

  };



  const cartTotal = cart.reduce(

  (total, item) => total + Number(item.price) * (item.qty || 1),

  0

);



const shippingCost = cartTotal >= 70 || cartTotal === 0 ? 0 : 5.95;



const finalTotal = cartTotal + shippingCost;
const validarCupaoCarrinho = async () => {
  if (!codigoCupao.trim() || cart.length === 0) return;

  setAValidarCupao(true);
  setCupaoErro("");
  setCupaoValidado(null);

  try {
    const res = await fetch(`${API_URL}/validate-coupon`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ items: cart, codigoCupao }),
    });

    const data = await res.json();

    if (!res.ok || !data.valido) {
      throw new Error(data.error || "Código promocional inválido.");
    }

    setCupaoValidado(data);
    sessionStorage.setItem("codigoCupao", data.codigoCupao);
  } catch (err) {
    sessionStorage.removeItem("codigoCupao");
    setCupaoErro(err.message || "Não foi possível validar o cupão.");
  } finally {
    setAValidarCupao(false);
  }
};

const totalComCupao = cupaoValidado
  ? cartTotal - cupaoValidado.desconto + shippingCost
  : finalTotal;



  // FORM

  const [form, setForm] = useState({

  name: "",

  reference: "",

  price: "",

  promoPrice: "",

  images: ["", "", "", ""],

  category: "homem-running",

  description: "",

  sizes: [],

  mainCategory: "",

  subCategory: ""

});

const handleSave = async () => {

  try {

    console.log(form);

    const res = await fetch("https://jomabasto-backend.onrender.com/produtos", {

      method: "POST",

      headers: {

        "Content-Type": "application/json",

        Authorization: `Bearer ${localStorage.getItem("token")}`

      },

      body: JSON.stringify(form),

    });



    const data = await res.json();



    if (!res.ok) {

      alert(data.error || "Erro ao guardar produto");

      return;

    }



    alert("Produto guardado!");



    console.log("PRODUTO GUARDADO:", data);



    setForm({

      name: "",

      designacao: "",

      price: "",

      images: [],

      description: "",

      sizes: []

    });



  } catch (err) {

    console.error(err);

    alert("Erro no servidor");

  }

};



  // PRODUTO ABERTO ATRAV&Eacute;S DA URL

  const productIdFromUrl = window.location.pathname.startsWith("/produto/")

    ? window.location.pathname.split("/produto/")[1]

    : null;

  // CARREGAR PRODUTOS

  useEffect(() => {

  async function loadProducts(retry = 0) {

    try {

      const res = await fetch(`${API_URL}/produtos`);



      if (!res.ok) throw new Error("Servidor indisponível");



      const data = await res.json();



      if (Array.isArray(data)) {

        console.log("Primeiro produto:", data[0]);

        setProducts(data);



        // Abrir automaticamente o produto indicado na URL

        if (productIdFromUrl) {

          const produtoUrl = data.find(

            (p) => String(p._id) === String(productIdFromUrl)

          );



          if (produtoUrl) {

            window.fbq?.("track", "ViewContent", {
              content_ids: [String(produtoUrl._id)],
              content_type: "product",
              content_name: produtoUrl.name,
              value: Number(produtoUrl.promoPrice ?? produtoUrl.price),
              currency: "EUR"
            });

            setSelectedProduct(produtoUrl);

            setActiveImage(0);

            setSelectedSize(null);

          }

        }

      } else {

        setProducts([]);

      }



    } catch (err) {

      console.log("Tentativa", retry + 1, "falhou");



      if (retry < 5) {

        setTimeout(() => loadProducts(retry + 1), 3000);

      } else {

        setProducts([]);

      }

    }

  }



  loadProducts();

}, []);



  // APAGAR PRODUTO

const deleteProduct = async (id) => {

  if (!window.confirm("Tem a certeza que pretende apagar este produto?")) {

    return;

  }



  try {

    const res = await fetch(

      `${API_URL}/produtos/${id}`,

      {

        method: "DELETE",

        headers: {

          Authorization: `Bearer ${localStorage.getItem("token")}`,

        },

      }

    );



    if (!res.ok) {

      const error = await res.text();

      alert("Erro ao apagar o produto.");

      console.error(error);

      return;

    }



    setProducts((prev) => prev.filter((p) => p._id !== id));

  } catch (err) {

    console.error(err);

    alert("Erro de ligação ao servidor.");

  }

};



  // EDITAR PRODUTO

  const editProduct = async (product) => {

    const newName = prompt("Novo nome:", product.name);

    const newPrice = prompt("Novo Preço:", product.price);

    const newImage = prompt(

  "Nova imagem URL:",

  product.imageUrl || product.images?.[0] || ""

);

    const newDescription = prompt("Nova Descrição:", product.description);



const newPromoPrice = prompt(

  "Preço promocional (deixe vazio se não existir):",

  product.promoPrice || ""

);



    const newSizes = prompt(

  "Tamanhos disponíveis (separados por vírgula):",

  product.sizes?.join(", ") || ""

);

console.log("TAMANHOS ESCOLHIDOS:", newSizes);



    if (!newName || !newPrice) return;



    console.log("A ENVIAR PARA BACKEND:", {

  name: newName,

  price: newPrice,

  imageUrl: newImage,

  description: newDescription,

  promoPrice: newPromoPrice

  ? Number(newPromoPrice)

  : null,

  sizes: newSizes

    ? newSizes.split(",").map(s => s.trim())

    : []

});

    

    const respostaEdicao = await fetch(`${API_URL}/produtos/${product._id}`, {

  method: "PUT",

  headers: {

    "Content-Type": "application/json",

    "Authorization": `Bearer ${localStorage.getItem("token")}`

  },

  body: JSON.stringify({

  name: newName,

  price: Number(newPrice),

  imageUrl: newImage,

  description: newDescription,

  promoPrice: newPromoPrice

  ? Number(newPromoPrice)

  : null,

  sizes: newSizes

    ? newSizes.split(",").map(s => s.trim())

    : []

})

});



    setProducts(products.map(p =>

  p._id === product._id

    ? {

        ...p,

        name: newName,

        price: Number(newPrice),

        imageUrl: newImage,

        description: newDescription,

        promoPrice: newPromoPrice

  ? Number(newPromoPrice)

  : null,

        sizes: newSizes

          ? newSizes.split(",").map(s => s.trim())

          : []

      }

    : p

));

  };



  const setPromocao = async (id) => {

  try {



    const res = await fetch(

      `https://jomabasto-backend.onrender.com/promocao/${id}`,

      {

        method: "PUT",

        headers: {

          Authorization: `Bearer ${localStorage.getItem("token")}`,

        },

      }

    );



    if (!res.ok) {

  const erro = await res.text();

  console.log("ERRO BACKEND:", erro);

    alert("Erro ao definir PROMOÇÃO: " + erro);

  return;

}



    alert("PROMOÇÃO definida com sucesso!");



  } catch (err) {

    console.error(err);

    alert("Erro de ligação ao servidor.");

  }

};



  // UPLOAD IMAGEM CLOUDINARY

  const handleImageUpload = async (e) => {

    const file = e.target.files[0];



    const formData = new FormData();

    formData.append("file", file);

    formData.append("upload_preset", "joma_upload");



    const res = await fetch(

      "https://api.cloudinary.com/v1_1/dboqymkjf/image/upload",

      {

        method: "POST",

        body: formData

      }

    );



    const data = await res.json();



    setForm({

      ...form,

      imageUrl: data.secure_url

    });

  };



  // ? ADICIONAR PRODUTO

  const addProduct = async () => {

  console.log("MAIN:", form.mainCategory);

  console.log("SUB:", form.subCategory);



  if (!form.name || !form.price || !form.images[0]) {

  alert("Preencha o nome, Preço e pelo menos uma imagem do produto.");

  return;

}



  const productData = {

  name: form.name,

  reference: form.reference,

  price: Number(form.price),

  promoPrice: form.promoPrice ? Number(form.promoPrice) : null,

  images: form.images,

  category: form.subCategory

    ? `${form.mainCategory}-${form.subCategory}`.toLowerCase()

    : form.mainCategory.toLowerCase(),

  description: form.description,

  sizes: form.sizes

};



console.log("PRODUCTO A ENVIAR:", productData);



  try {

    const res = await fetch("https://jomabasto-backend.onrender.com/produtos", {

      method: "POST",

      headers: {

        "Content-Type": "application/json",

        Authorization: `Bearer ${localStorage.getItem("token")}`

      },

      body: JSON.stringify(productData)

    });



    const savedProduct = await res.json();

    console.log("STATUS:", res.status);

    console.log("RESPOSTA:", savedProduct);



    setProducts((prev) => [...prev, savedProduct]);



    setForm({

      name: "",

      reference: "",

      price: "",

      images: [],

      category: "homem-running",

      description: "",

      mainCategory: "",

      subCategory: "",

      sizes: []

    });



    setShowForm(false);



  } catch (error) {

    console.log("? erro ao guardar produto:", error);

  }

};



console.log("CATEGORY:", category);

console.log("SUBCATEGORY:", subCategory);



console.log("CATEGORY:", category);

console.log("SUBCATEGORY:", subCategory);



  const prepararImportacaoJoma = () => {
    try {
      const blocos = jomaImportText.trim().split(/\r?\n\s*\r?\n/);
      const produtosImportar = blocos.filter(Boolean).map(bloco => {
        const campos = {};
        bloco.split(/\r?\n/).forEach(linha => {
          const separador = linha.indexOf(":");
          if (separador === -1) return;
          const chave = linha.slice(0, separador).trim().toLowerCase();
          const valor = linha.slice(separador + 1).trim();
          campos[chave] = valor;
        });

        const obter = (...nomes) => {
          for (const nome of nomes) {
            if (campos[nome] !== undefined) return campos[nome];
          }
          return "";
        };

        const precoRevendedor = Number(
          obter("preço revendedor", "preco revendedor").replace(",", ".")
        );
        const precoVendaTexto = obter("preço venda", "preco venda");

        return {
          name: obter("nome"),
          reference: obter("referência", "referencia"),
          description: obter("descrição", "descricao"),
          precoRevendedor,
          price: precoVendaTexto
            ? Number(precoVendaTexto.replace(",", "."))
            : Math.round(precoRevendedor * 2 * 100) / 100,
          images: obter("imagens").split(",").map(x => x.trim()).filter(Boolean),
          sizes: obter("tamanhos").split(",").map(x => x.trim()).filter(Boolean),
          category: obter("categoria")
        };
      });

      if (!produtosImportar.length || produtosImportar.some(p =>
        !p.name || !p.reference ||
        !Number.isFinite(p.precoRevendedor) || p.precoRevendedor < 0 ||
        !Number.isFinite(p.price) || p.price < 0
      )) {
        throw new Error("Verifica os nomes, referências e preços dos produtos.");
      }

      setJomaImportResult({ produtos: produtosImportar, criados: [], erros: [] });
    } catch (error) {
      setJomaImportResult({ erro: error.message });
    }
  };

  const importarProdutosJoma = async () => {
    if (!jomaImportResult?.produtos?.length) return;

    setJomaImportLoading(true);
    try {
      const resposta = await fetch(`${API_URL}/admin/importador/lote`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({
          produtos: jomaImportResult.produtos.map(produto => ({
            ...produto,
            category: produto.subCategory
              ? `${produto.mainCategory}-${produto.subCategory}`.toLowerCase()
              : produto.mainCategory.toLowerCase()
          }))
        })
      });

      const dados = await resposta.json();
      if (!resposta.ok) {
        throw new Error(dados.message || "Não foi possível importar os produtos.");
      }

      setJomaImportResult({
        ...jomaImportResult,
        criados: dados.criados || [],
        erros: dados.erros || []
      });
    } catch (error) {
      setJomaImportResult({
        ...jomaImportResult,
        erro: error.message
      });
    } finally {
      setJomaImportLoading(false);
    }
  };
  // FILTRO

  const availableSizes = Array.from(
    new Set(
      products.flatMap((p) =>
        Array.isArray(p.sizes) ? p.sizes : []
      )
    )
  )
    .map((size) => String(size).trim())
    .filter(Boolean)
    .map((size) => {
      const value = size
        .replace(/\s+/g, " ")
        .trim();

      const upper = value.toUpperCase();

      const aliases = {
        "10(3XS)": "3XS",
        "12(2XS)": "2XS",
        "14(XS)": "XS",
        "4XS": "4XS",
        "8(4XS)": "4XS",
        "XL.": "XL",
        "2XL.": "2XL",
        "ONE SIZE": "ONE SIZE",
      };

      return aliases[upper] || upper;
    })
    .filter((size, index, array) => array.indexOf(size) === index)
    .sort((a, b) => {
      const clothingOrder = [
        "3XS",
        "2XS",
        "XS",
        "XS-S",
        "S",
        "S+",
        "S-M",
        "M",
        "M-L",
        "L",
        "L-XL",
        "XL",
        "XL. 2XL",
        "2XL",
        "2XL-3XL",
        "3XL",
        "4XL",
        "5XL",
        "6XL",
        "7XL",
        "8XL",
      ];

      const indexA = clothingOrder.indexOf(a);
      const indexB = clothingOrder.indexOf(b);

      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB;
      }

      if (indexA !== -1) return -1;
      if (indexB !== -1) return 1;

      const numberA = Number(a.replace(",", "."));
      const numberB = Number(b.replace(",", "."));

      if (!Number.isNaN(numberA) && !Number.isNaN(numberB)) {
        return numberA - numberB;
      }

      return a.localeCompare(b, undefined, {
        numeric: true,
        sensitivity: "base",
      });
    });

  const filteredProducts = Array.isArray(products)

  ? products.filter((p) => {

      const main =

        typeof p.category === "object"

          ? p.category?.main

          : p.category;



      const sub =

        typeof p.category === "object"

          ? p.category?.sub

          : "";



      const mainLower = (main || "").toLowerCase();

const subLower = (sub || "").toLowerCase();



const selected = category.toLowerCase();



const matchMain =

  selected === "all" ||

  (selected === "promocoes" && p.promocao === true) ||

  (selected !== "promocoes" &&

    (mainLower === selected ||

      mainLower.startsWith(`${selected}-`) ||

      mainLower.endsWith(`-${selected}`) ||

      subLower === selected));



const matchSub =

  !subCategory || subLower === subCategory.toLowerCase();



const matchSearch =

  !search ||

  p.name?.toLowerCase().includes(search.toLowerCase());



const matchSize =
  !filterSize ||
  p.sizes?.some(
    (size) =>
      String(size).trim().toLowerCase() ===
      filterSize.trim().toLowerCase()
  );

const productPrice =
  p.promoPrice != null
    ? Number(p.promoPrice)
    : Number(p.price);

const matchPrice =
  !priceFilter ||
  (priceFilter === "0-25" && productPrice <= 25) ||
  (priceFilter === "25-50" && productPrice > 25 && productPrice <= 50) ||
  (priceFilter === "50-100" && productPrice > 50 && productPrice <= 100) ||
  (priceFilter === "100-150" && productPrice > 100 && productPrice <= 150) ||
  (priceFilter === "150+" && productPrice > 150);

const matchPromo =
  !promoFilter ||
  (promoFilter === "promo" && p.promocao === true) ||
  (promoFilter === "no-promo" && p.promocao !== true);

return (
  matchMain &&
  matchSub &&
  matchSearch &&
  matchSize &&
  matchPrice &&
  matchPromo
);

    })

  : [];

  const handleProductDrop = async (targetId, sourceId) => {
    if (!isAdmin || !sourceId || String(sourceId) === String(targetId)) return;
    if (sortOption && sortOption !== "relevant") return;

    const visiveis = [...filteredProducts];
    const from = visiveis.findIndex(p => String(p._id) === String(sourceId));
    const to = visiveis.findIndex(p => String(p._id) === String(targetId));
    if (from < 0 || to < 0) return;

    const [movido] = visiveis.splice(from, 1);
    visiveis.splice(to, 0, movido);

    const idsVisiveis = new Set(filteredProducts.map(p => String(p._id)));
    let indice = 0;
    const anteriores = products;
    const reordenados = products.map(p =>
      idsVisiveis.has(String(p._id)) ? visiveis[indice++] : p
    );

    setProducts(reordenados);
    setDraggedProductId(null);

    try {
      const resposta = await fetch(`${API_URL}/produtos/ordem`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ ids: reordenados.map(p => String(p._id)) })
      });

      if (!resposta.ok) {
        const detalhe = await resposta.text();
        console.error("Resposta do servidor:", resposta.status, detalhe);
        throw new Error(`HTTP ${resposta.status}: ${detalhe}`);
      }
    } catch (erro) {
      console.error("Nao foi possivel guardar a ordem dos produtos:", erro);
      setProducts(anteriores);
      alert("Nao foi possivel guardar a ordem. A alteracao foi revertida.");
    }
  };
  const handleColecaoDrop = async (targetId) => {
    const sourceId = colecaoArrastada;

    if (!isAdmin || !sourceId || sourceId === targetId) return;

    const anterior = [...ordemColecoes];
    const novaOrdem = [...ordemColecoes];
    const origem = novaOrdem.indexOf(sourceId);
    const destino = novaOrdem.indexOf(targetId);

    if (origem < 0 || destino < 0) return;

    const [movida] = novaOrdem.splice(origem, 1);
    novaOrdem.splice(destino, 0, movida);

    setOrdemColecoes(novaOrdem);
    setColecaoArrastada(null);

    try {
      const resposta = await fetch(`${API_URL}/colecoes/ordem`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${localStorage.getItem("token")}`
        },
        body: JSON.stringify({ ordem: novaOrdem })
      });

      if (!resposta.ok) {
        const detalhe = await resposta.text();
        throw new Error(`HTTP ${resposta.status}: ${detalhe}`);
      }
    } catch (erro) {
      console.error("Erro ao guardar a ordem das coleções:", erro);
      setOrdemColecoes(anterior);
      alert("Não foi possível guardar a ordem das coleções. A disposição anterior foi reposta.");
    }
  };
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (!sortOption || sortOption === "relevant") return 0;

    const priceA =
      a.promoPrice != null ? Number(a.promoPrice) : Number(a.price);

    const priceB =
      b.promoPrice != null ? Number(b.promoPrice) : Number(b.price);

    if (sortOption === "price-asc") {
      return priceA - priceB;
    }

    if (sortOption === "price-desc") {
      return priceB - priceA;
    }

    if (sortOption === "name-asc") {
      return String(a.name || "").localeCompare(
        String(b.name || ""),
        "pt",
        { sensitivity: "base" }
      );
    }

    if (sortOption === "name-desc") {
      return String(b.name || "").localeCompare(
        String(a.name || ""),
        "pt",
        { sensitivity: "base" }
      );
    }

    return 0;
  });

  useEffect(() => {

  if (search.trim().length < 2) return;



  if (filteredProducts.length > 0) {

    firstProductRef.current?.scrollIntoView({

      behavior: "smooth",

      block: "start",

    });

  }

}, [search, filteredProducts]);



  const addToCart = (product) => {

  console.log("PRODUTO AO ADICIONAR:", product);

  if (!product) return;



  if (!selectedSize) {

    alert("Escolhe um tamanho primeiro");

    return;

  }



  setCart((prev) => {

    const existing = prev.find(

      (item) =>

        item._id === product._id &&

        item.size === selectedSize

    );



    let updatedCart;



    if (existing) {

      updatedCart = prev.map((item) =>

        item._id === product._id && item.size === selectedSize

          ? { ...item, qty: (item.qty || 1) + 1 }

          : item

      );

    } else {

      updatedCart = [

      ...prev,

      {

        ...product,

        price:

          product.promoPrice != null

            ? Number(product.promoPrice)

            : Number(product.price),

        size: selectedSize,

        qty: 1,

      },

    ];

    }



        // GUARDAR NO LOCALSTORAGE (IMPORTANTE)

    localStorage.setItem("cart", JSON.stringify(updatedCart));



    const preco =

      product.promoPrice != null

        ? Number(product.promoPrice)

        : Number(product.price);



    ReactGA.event("add_to_cart", {

      currency: "EUR",

      value: preco,

      items: [

        {

          item_id: product._id,

          item_name: product.name,

          price: preco,

          quantity: 1,

          item_variant: selectedSize,

        },

      ],

    });



    return updatedCart;

  });

};



  // CHECKOUT

  const checkout = async () => {

  if (cart.length === 0) return;



  const order = {

    items: cart,

    total: cartTotal,

    user: user?.email,

    date: new Date()

  };



  try {

    const res = await fetch(`${API_URL}/encomendas`, {

      method: "POST",

      headers: {

        "Content-Type": "application/json"

      },

      body: JSON.stringify(order)

    });



    await res.json();



    setCart([]);

    localStorage.removeItem("cart");

    setCartOpen(false);



    alert("Compra finalizada!");

  } catch (err) {

    console.log("erro checkout:", err);

  }

};



  const sizes = [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46];



  return (

  <div

    style={{

      minHeight: "100vh",

      backgroundSize: "cover",

      backgroundPosition: "center",

      backgroundRepeat: "no-repeat",

    }}

  >

  

      {/* TOP ANNOUNCEMENT BAR */}
      <div className="announcement-bar" aria-label="Informações da loja">
        <div className="announcement-desktop">
  <div
      className="announcement-offers"
      role="link"
      tabIndex="0"
      onClick={() => selectCategory("promocoes")}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          selectCategory("promocoes");
        }
      }}
    >
      <span>OFERTAS DA SEMANA</span>
      <strong>VER OFERTAS ←</strong>
    </div><div className="announcement-center">
    <span>{t("freeShipping")}</span>
    <span>{t("easyReturns")}</span>
    <span>{t("securePayment")}</span>

    <div className="announcement-actions">
      <button type="button" onClick={() => setActiveInfoModal("distribuidores")}>{t("distributors")}</button>
      <button type="button" onClick={() => setActiveInfoModal("loja")}>{t("storeLocator")}</button>
      <button type="button" onClick={() => setActiveInfoModal("contacto")}>{t("contact")}</button>

      <div className="language-selector" aria-label="Selecionar idioma">
        <button
          type="button"
          className="language-flag language-current"
          onClick={() => setLanguageMenuOpen((open) => !open)}
          aria-label="Abrir opções de idioma"
          aria-expanded={languageMenuOpen}
          title="Selecionar idioma"
        >
          {languageFlags[currentLanguage] || languageFlags.pt}
        </button>

        {languageMenuOpen && (
          <div className="language-dropdown">
            <button type="button" className="language-flag" onClick={() => changeLanguage("pt")} aria-label="Português">{languageFlags.pt}</button>
            <button type="button" className="language-flag" onClick={() => changeLanguage("fr")} aria-label="Francês">{languageFlags.fr}</button>
            <button type="button" className="language-flag" onClick={() => changeLanguage("de")} aria-label="Alemão">{languageFlags.de}</button>
            <button type="button" className="language-flag" onClick={() => changeLanguage("es")} aria-label="Espanhol">{languageFlags.es}</button>
            <button type="button" className="language-flag" onClick={() => changeLanguage("en")} aria-label="Inglês">{languageFlags.en}</button>
          </div>
        )}
      </div>
    </div>
  </div>

  <div className="announcement-follow">
      <button
        type="button"
        aria-expanded={seguirOpen}
        aria-haspopup="true"
        onClick={() => setSeguirOpen((open) => !open)}
      >
        Seguir
      </button>

      {seguirOpen && (
        <div className="announcement-follow-dropdown">
          <a href="https://www.instagram.com/jomabasto/" target="_blank" rel="noopener noreferrer" onClick={() => setSeguirOpen(false)}>
            <FaInstagram size={16} /> Instagram
          </a>
          <a href="https://www.tiktok.com/@jomabasto" target="_blank" rel="noopener noreferrer" onClick={() => setSeguirOpen(false)}>
            <FaTiktok size={18} /> TikTok
          </a>
          <a href="https://www.facebook.com/share/14xEqAhX5kr/" target="_blank" rel="noopener noreferrer" onClick={() => setSeguirOpen(false)}>
            <FaFacebookF size={16} /> Facebook
          </a>
        </div>
      )}
    </div></div>
<div className="announcement-mobile">
          <span>{t("freeShipping")}</span>
          <span>{t("easyReturns")}</span>
          <span>{t("securePayment")}</span>
          <div className="announcement-mobile-actions">
            <button type="button" onClick={() => setActiveInfoModal("distribuidores")}>{t("distributors")}</button>
            <button type="button" onClick={() => setActiveInfoModal("loja")}>{t("storeLocator")}</button>
            <button type="button" onClick={() => setActiveInfoModal("contacto")}>{t("contact")}</button>
            <div className="language-selector" aria-label="Selecionar idioma">
              <button
                type="button"
                className="language-flag language-current"
                onClick={() => setLanguageMenuOpen((open) => !open)}
                aria-label="Abrir opções de idioma"
                aria-expanded={languageMenuOpen}
                title="Selecionar idioma"
              >
                {languageFlags[currentLanguage] || languageFlags.pt}
              </button>

              {languageMenuOpen && (
                <div className="language-dropdown">
                  <button type="button" className="language-flag" onClick={() => changeLanguage("pt")} aria-label="Português" title="Português">{languageFlags.pt}</button>
                  <button type="button" className="language-flag" onClick={() => changeLanguage("fr")} aria-label="Fran&ccedil;ais" title="Fran&ccedil;ais">{languageFlags.fr}</button>
                  <button type="button" className="language-flag" onClick={() => changeLanguage("de")} aria-label="Deutsch" title="Deutsch">{languageFlags.de}</button>
                  <button type="button" className="language-flag" onClick={() => changeLanguage("es")} aria-label="Espa&ntilde;ol" title="Espa&ntilde;ol">{languageFlags.es}</button>
                  <button type="button" className="language-flag" onClick={() => changeLanguage("en")} aria-label="English" title="English">{languageFlags.en}</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      {/* HEADER + MENU */}

      <header className="header">

        <div className="header-brand"><img src="/jomabasto.png" alt="JomaBasto" className="header-logo" /><span className="header-brand-text">JomaBasto Store</span></div>



        <div className="mobile-actions only-mobile">



  {logged && user?.name && (

    <span className="mobile-user">

      Olá

    </span>

  )}



  <button

  className="icon-btn"

  onClick={() => setSearchOpen(!searchOpen)}

>

  <FiSearch size={22} />

</button>



<button

  className="icon-btn"

  onClick={() => setShowFavorites(true)}

>

  <FiHeart size={22} />



  {favorites.length > 0 && (

    <span className="badge">

      {favorites.length}

    </span>

  )}

</button>



<button

  className="icon-btn"

  onClick={() => setCartOpen(true)}

>

  <FiShoppingBag size={22} />



  {cart.length > 0 && (

    <span className="badge">

      {cart.length}

    </span>

  )}

</button>



  {!logged ? (

  <button

    className="icon-btn"

    onClick={() => setShowLogin(true)}

  >

    <FiUser size={22} />

  </button>

) : (

  <details className="mobile-user-menu">

    <summary className="icon-btn">

      <FiUser size={22} />

    </summary>



    <div className="mobile-user-dropdown">

      <span>

        Olá

      </span>



      <button

  onClick={() => {

    setShowAccount(true);
    loadOrders();

  }}

>

  Minha Conta

</button>



<button

  onClick={handleLogout}

>

  Terminar sess&atilde;o

</button>

    </div>

  </details>

)}



</div>



{searchOpen && (

  <div className="mobile-search">

    <input

      type="text"

      placeholder="Pesquisar..."

      value={search}

      onChange={(e) => setSearch(e.target.value)}

      style={{

        width: "100%",

        padding: "10px",

        borderRadius: "20px",

        border: "1px solid #ccc",

        marginTop: "10px"

      }}

    />

  </div>

)}

        

        <button

  className="mobile-menu-btn"

  onClick={() => setMobileMenu(!mobileMenu)}

>

  <FiMenu />

</button>



{mobileMenu && (

  <div className="mobile-menu">



  <details className="mobile-item">

    <summary>{t("men")}</summary>



    <a onClick={(e) => selectMobileCategory("homem-running", e)}>Running</a>

    <a onClick={(e) => selectMobileCategory("homem-trail", e)}>Trail</a>

    <a onClick={(e) => selectMobileCategory("homem-futebol", e)}>{t("football")}</a>

      <a onClick={(e) => selectMobileCategory("homem-turf", e)}>Turf</a>

    <a onClick={(e) => selectMobileCategory("homem-futsal", e)}>Futsal</a>

    <a onClick={(e) => selectMobileCategory("homem-andebol", e)}>{t("handball")}</a>

    <a onClick={(e) => selectMobileCategory("homem-voleibol", e)}>{t("volleyball")}</a>

    <a onClick={(e) => selectMobileCategory("homem-basquetebol", e)}>{t("basketball")}</a>

    <a onClick={(e) => selectMobileCategory("homem-tenis", e)}>{t("tennis")}</a>

    <a onClick={(e) => selectMobileCategory("homem-padel", e)}>Padel</a>

    <a onClick={(e) => selectMobileCategory("homem-casual", e)}>Casual</a>

    <a onClick={(e) => selectMobileCategory("homem-caminhada", e)}>{t("hiking")}</a>

    <a onClick={(e) => selectMobileCategory("homem-ciclismo", e)}>{t("cycling")}</a>

  </details>



  <details className="mobile-item">

    <summary>{t("women")}</summary>



    <a onClick={(e) => selectMobileCategory("mulher-running", e)}>Running</a>

    <a onClick={(e) => selectMobileCategory("mulher-trail", e)}>Trail</a>

    <a onClick={(e) => selectMobileCategory("mulher-futebol", e)}>{t("football")}</a>

                    <a onClick={(e) => selectMobileCategory("mulher-turf", e)}>Turf</a>

    <a onClick={(e) => selectMobileCategory("mulher-futsal", e)}>Futsal</a>

    <a onClick={(e) => selectMobileCategory("mulher-andebol", e)}>{t("handball")}</a>

    <a onClick={(e) => selectMobileCategory("mulher-voleibol", e)}>{t("volleyball")}</a>

    <a onClick={(e) => selectMobileCategory("mulher-basquetebol", e)}>{t("basketball")}</a>

    <a onClick={(e) => selectMobileCategory("mulher-tenis", e)}>{t("tennis")}</a>

    <a onClick={(e) => selectMobileCategory("mulher-padel", e)}>Padel</a>

    <a onClick={(e) => selectMobileCategory("mulher-casual", e)}>Casual</a>

    <a onClick={(e) => selectMobileCategory("mulher-caminhada", e)}>{t("hiking")}</a>

    <a onClick={(e) => selectMobileCategory("mulher-ciclismo", e)}>{t("cycling")}</a>

  </details>



  <details className="mobile-item">

    <summary>{t("children")}</summary>



    <a onClick={(e) => selectMobileCategory("crianca-running", e)}>Running</a>

    <a onClick={(e) => selectMobileCategory("crianca-trail", e)}>Trail</a>

    <a onClick={(e) => selectMobileCategory("crianca-futebol", e)}>{t("football")}</a>

                    <a onClick={(e) => selectMobileCategory("crianca-turf", e)}>Turf</a>

    <a onClick={(e) => selectMobileCategory("crianca-futsal", e)}>Futsal</a>

    <a onClick={(e) => selectMobileCategory("crianca-casual", e)}>Casual</a>

  </details>



  <details className="mobile-item">

    <summary>{t("accessories")}</summary>



    <a onClick={(e) => selectMobileCategory("acessorios-bolas", e)}>{t("balls")}</a>

    <a onClick={(e) => selectMobileCategory("acessorios-luvas", e)}>{t("gloves")}</a>

    <a onClick={(e) => selectMobileCategory("acessorios-meias", e)}>{t("socks")}</a>

    <a onClick={(e) => selectMobileCategory("acessorios-mochilas", e)}>{t("backpacks")}</a>

    <a onClick={(e) => selectMobileCategory("acessorios-bones", e)}>{t("caps")}</a>

    <a onClick={(e) => selectMobileCategory("acessorios-trail-running", e)}>Trail / Running</a>

    <a onClick={(e) => selectMobileCategory("acessorios-verao", e)}>{t("summer")}</a>

    <a onClick={(e) => selectMobileCategory("acessorios-outros", e)}>{t("others")}</a>

  </details>



    <details className="mobile-item">

    <summary>{t("textile")}</summary>



    <a onClick={(e) => selectMobileCategory("textil-homem", e)}>Homem</a>

    <a onClick={(e) => selectMobileCategory("textil-mulher", e)}>Mulher</a>

    <a onClick={(e) => selectMobileCategory("textil-crianca", e)}>Criança</a>

    <a onClick={(e) => selectMobileCategory("textil-brama", e)}>BRAMA</a>
    <a onClick={(e) => selectMobileCategory("textil-outlet", e)}>Outlet</a>

  </details>



  <div className="mobile-item">

    <a onClick={(e) => selectMobileCategory("outlet", e)}>Outlet</a>

  </div>



  <div className="mobile-item">

    <a onClick={(e) => selectMobileCategory("edicoes-especiais", e)}>

      EDIÇÕES Especiais

    </a>

  </div>





  </div>

)}



        <nav className="nav"> 

          {!logged ? (

  <button

    className="icon-btn"

    onClick={() => setShowLogin(true)}

  >

    <FiUser size={22} />

  </button>

) : (

  <>

    <span className="desktop-user">

      Olá

    </span>



    <button

  className="icon-btn"

  onClick={() => { setShowAccount(true);  }}

>

  <FiUser size={22} />

</button>



    {/* ADMIN AQUI */}

    {isAdmin && (

      <span style={{ marginLeft: "10px", color: "red" }}>

        ADMIN

      </span>

    )}

  </>

)}



          {/* HOMEM */}

          <div className="dropdown">

            <a onClick={() => setCategory("all")}>{t("men")}</a>

            <div className="dropdown-menu">

              <a onClick={() => selectCategory("homem-running")}>Running</a>

              <a onClick={() => selectCategory("homem-trail")}>Trail</a>

              <a onClick={() => selectCategory("homem-futebol")}>{t("football")}</a>

                <a onClick={() => selectCategory("homem-turf")}>Turf</a>

              <a onClick={() => selectCategory("homem-futsal")}>Futsal</a>

              <a onClick={() => selectCategory("homem-andebol")}>{t("handball")}</a>

              <a onClick={() => selectCategory("homem-voleibol")}>{t("volleyball")}</a>

              <a onClick={() => selectCategory("homem-basquetebol")}>{t("basketball")}</a>

              <a onClick={() => selectCategory("homem-tenis")}>{t("tennis")}</a>

              <a onClick={() => selectCategory("homem-padel")}>Padel</a>

              <a onClick={() => selectCategory("homem-casual")}>Casual</a>

              <a onClick={() => selectCategory("homem-caminhada")}>{t("hiking")}</a>

              <a onClick={() => selectCategory("homem-ciclismo")}>{t("cycling")}</a>

            </div>

          </div>



          {/* MULHER */}

          <div className="dropdown">

            <a onClick={() => setCategory("all")}>{t("women")}</a>

            <div className="dropdown-menu">

              <a onClick={() => selectCategory("mulher-running")}>Running</a>

              <a onClick={() => selectCategory("mulher-trail")}>Trail</a>

              <a onClick={() => selectCategory("mulher-futebol")}>{t("football")}</a>

              <a onClick={() => selectCategory("mulher-turf")}>Turf</a>

              <a onClick={() => selectCategory("mulher-futsal")}>Futsal</a>

              <a onClick={() => selectCategory("mulher-andebol")}>{t("handball")}</a>

              <a onClick={() => selectCategory("mulher-voleibol")}>{t("volleyball")}</a>

              <a onClick={() => selectCategory("mulher-basquetebol")}>{t("basketball")}</a>

              <a onClick={() => selectCategory("mulher-tenis")}>{t("tennis")}</a>

              <a onClick={() => selectCategory("mulher-padel")}>Padel</a>

              <a onClick={() => selectCategory("mulher-casual")}>Casual</a>

              <a onClick={() => selectCategory("mulher-caminhada")}>{t("hiking")}</a>

              <a onClick={() => selectCategory("mulher-ciclismo")}>{t("cycling")}</a>

            </div>

          </div>



          {/* Criança */}

          <div className="dropdown">

            <a onClick={() => setCategory("all")}>{t("children")}</a>

            <div className="dropdown-menu">

              <a onClick={() => selectCategory("crianca-running")}>Running</a>

              <a onClick={() => selectCategory("crianca-trail")}>Trail</a>

              <a onClick={() => selectCategory("crianca-futebol")}>{t("football")}</a>

              <a onClick={() => selectCategory("crianca-turf")}>Turf</a>

              <a onClick={() => selectCategory("crianca-futsal")}>Futsal</a>

              <a onClick={() => selectCategory("crianca-casual")}>Casual</a>

            </div>

          </div>



          {/* ACESSÓRIOS */}

          <div className="dropdown">

            <a onClick={() => setCategory("all")}>{t("accessories")}</a>

            <div className="dropdown-menu">

              <a onClick={() => selectCategory("acessorios-bolas")}>{t("balls")}</a>

              <a onClick={() => selectCategory("acessorios-luvas")}>{t("gloves")}</a>

              <a onClick={() => selectCategory("acessorios-meias")}>{t("socks")}</a>

              <a onClick={() => selectCategory("acessorios-mochilas")}>{t("backpacks")}</a>

              <a onClick={() => selectCategory("acessorios-bones")}>{t("caps")}</a>

              <a onClick={() => selectCategory("acessorios-trail-running")}>Trail/Running</a>

              <a onClick={() => selectCategory("acessorios-verao")}>{t("summer")}</a>

              <a onClick={() => selectCategory("acessorios-outros")}>{t("others")}</a>

            </div>

          </div>



          {/* Têxtil */}

<div className="dropdown">

  <a onClick={() => setCategory("all")}>{t("textile")}</a>

  <div className="dropdown-menu">

    <a onClick={() => selectCategory("textil-homem")}>{t("men")}</a>

    <a onClick={() => selectCategory("textil-mulher")}>{t("women")}</a>

    <a onClick={() => selectCategory("textil-crianca")}>{t("children")}</a>

    <a onClick={() => selectCategory("textil-brama")}>BRAMA</a>
    <a onClick={() => selectCategory("textil-outlet")}>Outlet</a>

  </div>

</div>



          {/* OUTLET */}

<a onClick={() => selectCategory("outlet")}>Outlet</a>



{/* EDIÇÕES ESPECIAIS */}

<a onClick={() => selectCategory("edicoes-especiais")}>

  EDIÇÕES Especiais

</a>



<div className="search-box">

  <FiSearch className="search-icon" />



  <input

    type="text"

    placeholder="Pesquisar produtos..."

    value={search}

    onChange={(e) => setSearch(e.target.value)}

    className="search-input"

  />

</div>



{/* FAVORITOS */}

<button className="icon-btn" onClick={() => setShowFavorites(true)}>

  <FiHeart size={22} />

  {favorites.length > 0 && (

    <span className="badge">{favorites.length}</span>

  )}

</button>



          {/* CARRINHO */}

          <button className="icon-btn" onClick={() => setCartOpen(true)}>

  <FiShoppingBag size={22} />

  {cart.length > 0 && (

    <span className="badge">{cart.length}</span>

  )}

</button>



        </nav>

      </header>



      {isHomePage && (

  <>

    <button
  type="button"
  onClick={() => selectCategory("promocoes")}
  className="natal-poster-button"
  aria-label="Ver ofertas de Natal JomaBasto"
  style={{
    display: "block",
    width: "calc(100vw - 24px)",
    maxWidth: "none",
    marginLeft: "calc(50% - 50vw + 12px)",
    marginRight: "calc(50% - 50vw + 12px)",
    padding: 0,
    border: 0,
    background: "transparent",
    cursor: "pointer",
    lineHeight: 0
  }}
>
  <picture>
    <source media="(max-width: 768px)" srcSet="/natal-r1000mobile.jpg" />
    <img
      src="/natal-r1000.jpg"
      alt="Bom Natal JomaBasto &mdash; Joma R-1000 Carbon Plate e TR-9 Trail. Ver ofertas."
      style={{
        display: "block",
        width: "100%",
        height: "auto"
      }}
    />
  </picture>
</button>
<div className="natal-mensagem-alternada" style={{display:"flex", flexWrap:"wrap", justifyContent:"center", alignItems:"center", gap:"8px 22px", whiteSpace:"normal", padding:"12px 10px", boxSizing:"border-box"}}><span style={{fontWeight:800, whiteSpace:"normal"}}>15% de desconto em todo o Site</span><span style={{fontWeight:600, whiteSpace:"normal"}}>Código: <strong style={{color:"#a17b32", letterSpacing:"1px"}}>2027JOBASTO15</strong></span></div>
    <section className="colecoes-2027" aria-label="Coleções Joma 2027">
      {ordemColecoes.map(id => {
        const colecao = COLECOES_2027.find(item => item.id === id);
        if (!colecao) return null;

        return (
          <button
            key={colecao.id}
            type="button"
            draggable={isAdmin}
            onDragStart={(e) => {
              if (!isAdmin) {
                e.preventDefault();
                return;
              }

              setColecaoArrastada(colecao.id);
              e.dataTransfer.effectAllowed = "move";
              e.dataTransfer.setData("text/plain", colecao.id);
            }}
            onDragOver={(e) => {
              if (isAdmin && colecaoArrastada) {
                e.preventDefault();
                e.dataTransfer.dropEffect = "move";
              }
            }}
            onDrop={(e) => {
              e.preventDefault();
              if (isAdmin) {
                colecaoArrastadaRef.current = true;
                handleColecaoDrop(colecao.id);
                window.setTimeout(() => {
                  colecaoArrastadaRef.current = false;
                }, 500);
              }
            }}
            onDragEnd={() => {
              setColecaoArrastada(null);
            }}
            onClick={() => {
              if (isAdmin && colecaoArrastadaRef.current) {
                colecaoArrastadaRef.current = false;
                return;
              }
              selectCategory(colecao.id);
            }}
            aria-label={`Ver coleção ${colecao.alt}`}
            style={{
              cursor: isAdmin ? "grab" : "pointer",
              opacity: colecaoArrastada === colecao.id ? 0.45 : 1
            }}
          >
            <img src={colecao.imagem} alt={colecao.alt} />
          </button>
        );
      })}
    </section>
    {/* HERO */}
<div className="ofertas-semana-bar" role="link" tabIndex="0" onClick={() => selectCategory("promocoes")} onKeyDown={(e) => { if (e.target !== e.currentTarget) return; if (e.key === "Enter" || e.key === " ") selectCategory("promocoes"); }}>
  <span className="ofertas-semana-text">OFERTAS DA SEMANA</span>
  <span className="ofertas-semana-cta">VER OFERTAS&nbsp; &#8594;</span>
  <div style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", zIndex: 1001 }} onClick={(e) => e.stopPropagation()} onKeyDown={(e) => e.stopPropagation()}>
    <button type="button" aria-expanded={seguirOpen} aria-haspopup="true" onClick={(e) => { e.stopPropagation(); setSeguirOpen((open) => !open); }} style={{ background: "#0875E1", color: "#fff", border: "1px solid #0875E1", borderRadius: 20, padding: "8px 16px", fontSize: 12, fontWeight: 700, letterSpacing: "0.04em", cursor: "pointer", boxShadow: "0 2px 6px rgba(0,0,0,.16)" }}>Seguir</button>
    {seguirOpen && <div style={{ position: "absolute", top: "calc(100% + 8px)", right: 0, zIndex: 99999, minWidth: 145, padding: "5px 0", background: "#fff", border: "1px solid #e5e5e5", borderRadius: 6, boxShadow: "0 5px 18px rgba(0,0,0,.12)" }}>
      <a href="https://www.instagram.com/jomabasto/" target="_blank" rel="noopener noreferrer" onClick={() => setSeguirOpen(false)} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 12px", color: "#111", fontSize: 13, textDecoration: "none" }}><span style={{ width: 22, height: 22, borderRadius: 7, background: "linear-gradient(45deg, #feda75, #fa7e1e, #d62976, #962fbf, #4f5bd5)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 }}><FaInstagram size={15} /></span> Instagram</a>
      <a href="https://www.tiktok.com/@jomabasto" target="_blank" rel="noopener noreferrer" onClick={() => setSeguirOpen(false)} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 12px", color: "#111", fontSize: 13, textDecoration: "none" }}><span style={{ width: 22, height: 22, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#000", filter: "drop-shadow(1px 0 #25F4EE) drop-shadow(-1px 0 #FE2C55)", flexShrink: 0 }}><FaTiktok size={19} /></span> TikTok</a>
      <a href="https://www.facebook.com/share/14xEqAhX5kr/" target="_blank" rel="noopener noreferrer" onClick={() => setSeguirOpen(false)} style={{ display: "flex", alignItems: "center", gap: 9, padding: "9px 12px", color: "#111", fontSize: 13, textDecoration: "none" }}><span style={{ width: 22, height: 22, borderRadius: "50%", background: "#1877F2", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 }}><FaFacebookF size={14} /></span> Facebook</a>
    </div>}
</div>

  </div>

    <style>{`
      .ofertas-semana-bar {
        position: fixed;
        top: 108px;
        left: 0;
        right: 0;
        z-index: 999;
        margin: 0;
        width: 100%;
        min-height: 42px;
        display: flex;
        align-items: center;
        justify-content: flex-start;
        gap: 14px;
        box-sizing: border-box;
        padding: 7px 16px;
        cursor: pointer;
        user-select: none;
        background: #fff;
        color: #111;
        overflow: visible;
        transition: background-color .25s ease, transform .25s ease;
      }

      .ofertas-semana-text {
        font-size: 13px;
        font-weight: 700;
        letter-spacing: .08em;
        animation: ofertasSemanaFade 3.8s ease-in-out infinite;
      }

      .ofertas-semana-cta {
        color: #0057d9;
        font-size: 13px;
        font-weight: 700;
        letter-spacing: .06em;
        opacity: .95;
        transition: transform .25s ease, opacity .25s ease;
      }

      .ofertas-semana-bar:hover {
        background: #f7f7f7;
        transform: translateY(-1px);
      }

      .ofertas-semana-bar:hover .ofertas-semana-text {
        animation-play-state: paused;
        opacity: 1;
      }

      .ofertas-semana-bar:hover .ofertas-semana-cta {
        opacity: 1;
        transform: translateX(5px);
      }

      .ofertas-semana-bar:focus-visible {
        outline: 2px solid currentColor;
        outline-offset: -2px;
      }

      @keyframes ofertasSemanaFade {
        0%, 18% { opacity: 0; transform: translateY(3px); }
        32%, 72% { opacity: 1; transform: translateY(0); }
        86%, 100% { opacity: 0; transform: translateY(-3px); }
      }

      @media (max-width: 700px) {
        .ofertas-semana-bar {
          min-height: 40px;
          gap: 9px;
          padding: 6px 10px;
        }

        .ofertas-semana-text {
          font-size: 11px;
          letter-spacing: .055em;
        }

        .ofertas-semana-cta {
          font-size: 10px;
          letter-spacing: .035em;
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .ofertas-semana-text {
          animation: none;
          opacity: 1;
        }

        .ofertas-semana-bar,
        .ofertas-semana-cta {
          transition: none;
        }
      }
    `}</style>
    <section className="home-hero-layout">

      <article className="hero-video-card home-block-trail">
        <button
          type="button"
          className="hero-video-button"
          onClick={() => selectCategory("trail")}
          aria-label="Ver Trail"
        >
          <img className="trail-video-poster" src="https://www.joma-sport.com/blog/wp-content/uploads/2026/02/tamano-blog-72.png" alt="Trail Joma" />
          <iframe
            ref={trailVideoFrameRef}
            className={`hero-video ${trailVideoLoaded ? "trail-video-loaded" : ""}`}
            src="https://player.vimeo.com/video/915072101?autoplay=1&muted=1&loop=1&background=1"
            title="Trail Joma"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
          />
          <video
            className="hero-video-mobile"
            src="/videos/futebol-mobile.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Trail Joma"
          />
        </button>
      </article>

      <div className="home-poster-intro home-block-running">
        <div>
          <strong>RUNNING</strong>
          <small>Corre mais. Vai mais longe.</small>
        </div>
        <div>
          <strong>TRAIL</strong>
          <small>Aventura sem limites.</small>
        </div>
      </div>

      <div className="home-poster-row home-block-running-posters">
        <button type="button" onClick={() => selectCategory("running")}>
          <img src="/images/running-novo.jpg" alt="Running Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("trail")}>
          <img src="/images/trail-novo.jpg" alt="Trail Joma" />
        </button>
      </div>
      <div className="home-desktop-media-row home-desktop-running-row">
        <button type="button" onClick={() => selectCategory("running")} aria-label="Ver Running">
          <img src="/images/running-novo.jpg" alt="Running Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("trail")} aria-label="Ver Trail">
          <video className="home-desktop-video" src="/videos/trail.mp4" autoPlay muted loop playsInline preload="metadata" aria-label="Trail Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("trail")} aria-label="Ver Trail">
          <img src="/images/trail-novo.jpg" alt="Trail Joma" />
        </button>
      </div>

      <article className="hero-video-card hero-video-futebol home-block-futebol">
        <button
          type="button"
          className="hero-video-button"
          onClick={() => selectCategory("futebol")}
          aria-label="Ver Futebol"
        >
          <iframe
            className="hero-video"
            src="https://player.vimeo.com/video/1174665657?autoplay=1&muted=1&loop=1&background=1"
            title="Futebol Joma"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
          />
          <video
            className="hero-video-mobile"
            src="/videos/trail-mobile.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Futebol Joma"
          />
        </button>
      </article>

      <section className="seo-home home-block-seo">
        <div className="seo-home-container">
          <h2>Loja Oficial JomaBasto em Portugal</h2>

          <p>
            A <strong>JomaBasto Store</strong> &eacute; revendedora oficial da <strong>Joma</strong> em Portugal,
            com <strong>sapatilhas, vestuário e acessórios</strong> para <strong>Running, Trail, Futebol, Turf, Futsal, Andebol, Voleibol, Basquetebol, Ténis, Padel, Casual, Caminhada e Ciclismo</strong>.
          </p>

          <p>
            <strong>Produtos originais Joma, envio para todo Portugal, pagamentos seguros e apoio especializado.</strong>
          </p>
        </div>
      </section>



      <div className="home-poster-intro home-block-futebol-intro">
        <div>
          <strong>FUTEBOL</strong>
          <small>Joga para vencer.</small>
        </div>
        <div>
          <strong>FUTSAL</strong>
          <small>Velocidade em cada jogada.</small>
        </div>
      </div>

      <div className="home-poster-row home-block-futebol-posters">
        <button type="button" onClick={() => selectCategory("futebol")}>
          <img src="/images/futebol-novo.jpg" alt="Futebol Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("futsal")}>
          <img src="/images/futsal-novo.jpg" alt="Futsal Joma" />
        </button>
      </div>
      <div className="home-desktop-media-row home-desktop-football-row">
        <button type="button" onClick={() => selectCategory("futebol")} aria-label="Ver Futebol">
          <img src="/images/futebol-novo.jpg" alt="Futebol Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("futebol")} aria-label="Ver Futebol">
          <video className="home-desktop-video" src="/videos/trail-mobile.mp4" autoPlay muted loop playsInline preload="metadata" aria-label="Futebol Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("futsal")} aria-label="Ver Futsal">
          <img src="/images/futsal-novo.jpg" alt="Futsal Joma" />
        </button>
      </div>

      <div className="home-section-divider home-block-divider">
        <strong>JOMA BASTO</strong>
        <span>DESPORTO &middot; PERFORMANCE &middot; PAIX&Atilde;O</span>
        <small>Equipamento para cada desafio.</small>
      </div>

      <article className="hero-video-card home-block-tenis">
        <button
          type="button"
          className="hero-video-button"
          onClick={() => selectCategory("padel")}
          aria-label="Ver Padel"
        >
          <iframe
            className="hero-video"
            src="https://player.vimeo.com/video/1200411324?autoplay=1&muted=1&loop=1&background=1"
            title="Padel Joma"
            frameBorder="0"
            allow="autoplay; fullscreen; picture-in-picture"
          />
          <video
            className="hero-video-mobile"
            src="/videos/tenis-mobile.mp4"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-label="Ténis Joma"
          />
        </button>
      </article>

      <div className="home-poster-intro home-block-tenis-intro">
        <div>
          <strong>T&Eacute;NIS</strong>
          <small>Precis&atilde;o em cada ponto.</small>
        </div>
        <div>
          <strong>PADEL</strong>
          <small>Joga. Mexe-te. Diverte-te.</small>
        </div>
      </div>

      <div className="home-poster-row home-block-tenis-posters">
        <button type="button" onClick={() => selectCategory("tenis")}>
          <img src="/images/tenis-novo.jpg" alt="Ténis Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("padel")}>
          <img src="/images/padel-novo.jpg" alt="Padel Joma" />
        </button>
      </div>
      <div className="home-desktop-media-row home-desktop-tennis-row">
        <button type="button" onClick={() => selectCategory("tenis")} aria-label="Ver Ténis">
          <img src="/images/tenis-novo.jpg" alt="Ténis Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("padel")} aria-label="Ver Padel">
          <video className="home-desktop-video" src="/videos/tenis-mobile.mp4" autoPlay muted loop playsInline preload="metadata" aria-label="Padel Joma" />
        </button>
        <button type="button" onClick={() => selectCategory("padel")} aria-label="Ver Padel">
          <img src="/images/padel-novo.jpg" alt="Padel Joma" />
        </button>
      </div>

    </section>
</>

)}



{/* FORM */}

<section ref={productsRef} className="products-section">




        {isAdmin && (
  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
    <button onClick={() => setShowForm(!showForm)}>
      {showForm ? "Fechar" : "+ Adicionar Produto"}
    </button>
    <button onClick={() => setShowJomaImporter(!showJomaImporter)}>
      {showJomaImporter ? "Fechar Importador" : "Importar Produtos Joma"}
    </button>
  </div>
)}


{showJomaImporter && (
  <div className="form" style={{ marginTop: 12, padding: 14 }}>
    <h3>Importar Produtos Joma</h3>
    <p>Recebe os produtos pela extensão ou cola os dados manualmente.</p>

    <textarea
      rows={5}
      style={{ width: "100%", boxSizing: "border-box" }}
      placeholder={"Nome: Produto\nReferência: REF123\nPreço revendedor: 50\nPreço venda: 100\nImagens: https://exemplo.pt/imagem.jpg\nTamanhos: 40,41,42"}
      value={jomaImportText}
      onChange={(e) => {
        setJomaImportText(e.target.value);
        setJomaImportResult(null);
      }}
    />

    <button type="button" onClick={prepararImportacaoJoma}>
      Pré-visualizar produtos
    </button>

    {jomaImportResult?.erro && (
      <p style={{ color: "red" }}>{jomaImportResult.erro}</p>
    )}

    {jomaImportResult?.produtos && (
      <div style={{ marginTop: 12 }}>
        <h4>Pré-visualização ({jomaImportResult.produtos.length})</h4>

        {jomaImportResult.produtos.map((produto, index) => {
          const subcategorias = {
            homem: ["running", "trail", "futebol", "turf", "futsal", "andebol", "voleibol", "basquetebol", "tenis", "padel", "casual", "caminhada", "ciclismo"],
            mulher: ["running", "trail", "futebol", "turf", "casual", "caminhada", "ciclismo", "futsal", "andebol", "voleibol", "basquetebol", "tenis", "padel"],
            crianca: ["running", "trail", "Futsal", "futebol", "turf", "casual"],
            acessorios: ["bolas", "luvas", "meias", "mochilas", "bones", "trail-running", "verao", "outros"],
            textil: ["homem", "mulher", "crianca", "brama", "outlet"]
          };

          const atualizarProduto = (alteracoes) => {
            setJomaImportResult(atual => ({
              ...atual,
              produtos: atual.produtos.map((p, i) =>
                i === index ? { ...p, ...alteracoes } : p
              )
            }));
          };

          return (
            <div key={produto.reference + index}
              style={{ border: "1px solid #ddd", borderRadius: 8, padding: 10, marginBottom: 10 }}>
              <strong>{produto.name}</strong>
              <div style={{ fontSize: 13, color: "#666", marginTop: 3 }}>
                Ref.: {produto.reference} · {Number(produto.price).toFixed(2)} €
              </div>

              <div style={{ display: "flex", gap: 7, flexWrap: "wrap", marginTop: 9 }}>
                {produto.images.slice(0, 4).map((imagem, i) => (
                  <img key={imagem + i} src={imagem}
                    alt={`Fotografia ${i + 1}`}
                    style={{ width: 76, height: 76, objectFit: "contain", border: "1px solid #ddd", borderRadius: 5 }} />
                ))}
              </div>

              {produto.description && (
                <p style={{
                  fontSize: 13,
                  lineHeight: 1.5,
                  marginTop: 9,
                  whiteSpace: "pre-line"
                }}>
                  {produto.description}
                </p>
              )}

              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 10 }}>
                <select
                  value={produto.mainCategory || ""}
                  onChange={e => atualizarProduto({ mainCategory: e.target.value, subCategory: "" })}
                  style={{ flex: 1, minWidth: 140 }}>
                  <option value="">Categoria principal</option>
                  <option value="homem">Homem</option>
                  <option value="mulher">Mulher</option>
                  <option value="crianca">Criança</option>
                  <option value="acessorios">Acessórios</option>
                  <option value="textil">Têxtil</option>
                  <option value="outlet">Outlet</option>
                  <option value="edicoes-especiais">Edições Especiais</option>
                </select>

                {produto.mainCategory && (
                  <select
                    value={produto.subCategory || ""}
                    onChange={e => atualizarProduto({ subCategory: e.target.value })}
                    style={{ flex: 1, minWidth: 140 }}>
                    <option value="">Sem subcategoria</option>
                    {(subcategorias[produto.mainCategory] || []).map(sub => (
                      <option key={sub} value={sub}>{sub}</option>
                    ))}
                  </select>
                )}
              </div>

              <div style={{ fontSize: 12, color: "#555", marginTop: 8 }}>
                Tamanhos: {produto.sizes.join(", ") || "Não indicados"}
              </div>

              {produto.stockBySize?.length > 0 && (
                <details style={{ marginTop: 6 }}>
                  <summary style={{ cursor: "pointer", fontSize: 13 }}>
                    Consultar stock por tamanho ({produto.stockBySize.length})
                  </summary>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 7 }}>
                    {produto.stockBySize.map((item, i) => (
                      <span key={item.size + i}
                        style={{ border: "1px solid #ddd", borderRadius: 4, padding: "3px 7px", fontSize: 12 }}>
                        {item.size}: {item.stock}
                      </span>
                    ))}
                  </div>
                </details>
              )}
            </div>
          );
        })}

        <p style={{ color: "#b45309", fontSize: 13 }}>
          Atenção: os produtos ficam publicados na loja após a importação.
        </p>

        <button type="button" onClick={importarProdutosJoma}
          disabled={jomaImportLoading || jomaImportResult.produtos.some(p => !p.mainCategory)}>
          {jomaImportLoading ? "A importar..." : "Importar produtos"}
        </button>

        {jomaImportResult.produtos.some(p => !p.mainCategory) && (
          <p style={{ fontSize: 12, color: "#b45309" }}>
            Escolhe uma categoria principal para cada produto antes de importar.
          </p>
        )}

        {jomaImportResult.criados?.length > 0 && (
          <p style={{ color: "green" }}>Produtos importados: {jomaImportResult.criados.length}</p>
        )}

        {jomaImportResult.erros?.length > 0 && (
          <div style={{ color: "red" }}>
            {jomaImportResult.erros.map((erro, index) => (
              <p key={index}>{erro.reference}: {erro.message}</p>
            ))}
          </div>
        )}
      </div>
    )}
  </div>
)}
{showForm && (

          <div className="form">



            <input

              placeholder="Nome"

              value={form.name}

              onChange={(e) => setForm({ ...form, name: e.target.value })}

            />



            <input

  placeholder="Referência"

  value={form.reference}

  onChange={(e) =>

    setForm({ ...form, reference: e.target.value })

  }

/>



            <input

              placeholder="Pre&ccedil;o"

              value={form.price}

              onChange={(e) => setForm({ ...form, price: e.target.value })}

            />



<input

  type="number"

  placeholder="Pre&ccedil;o PROMOÇÃO (opcional)"

  value={form.promoPrice || ""}

  onChange={(e) =>

    setForm({

      ...form,

      promoPrice: e.target.value

    })

  }

/>



<select

  value={form.mainCategory}

  onChange={(e) =>

    setForm({ ...form, mainCategory: e.target.value, subCategory: "" })

  }

></select>



            <select

  value={form.mainCategory}

  onChange={(e) =>

    setForm({ ...form, mainCategory: e.target.value, subCategory: "" })

  }

>

  <option value="">Categoria principal</option>

  <option value="homem">Homem</option>

  <option value="mulher">Mulher</option>

  <option value="crianca">Criança</option>

  <option value="acessorios">ACESSÓRIOS</option>

  <option value="textil">Têxtil</option>

  <option value="outlet">Outlet</option>

  <option value="edicoes-especiais">

    EDIÇÕES Especiais

  </option>

</select>

{form.mainCategory && (

  <select

    value={form.subCategory}

    onChange={(e) =>

      setForm({ ...form, subCategory: e.target.value })

    }

  >

    <option value="">Subcategoria</option>



    {form.mainCategory === "homem" && (

      <>

        <option value="running">Running</option>

        <option value="trail">Trail</option>

        <option value="futebol">Futebol</option>

        <option value="turf">Turf</option>

        <option value="futsal">Futsal</option>

        <option value="andebol">Andebol</option>

        <option value="voleibol">Voleibol</option>

        <option value="basquetebol">Basquetebol</option>

        <option value="tenis">Ténis</option>

        <option value="padel">Padel</option>

        <option value="casual">Casual</option>

        <option value="caminhada">Caminhada</option>

        <option value="ciclismo">Ciclismo</option>

      </>

    )}



    {form.mainCategory === "mulher" && (

      <>

        <option value="running">Running</option>

        <option value="trail">Trail</option>

        <option value="futebol">Futebol</option>

        <option value="turf">Turf</option>

        <option value="casual">Casual</option>

        <option value="caminhada">Caminhada</option>

        <option value="ciclismo">Ciclismo</option>

        <option value="futsal">Futsal</option>

        <option value="andebol">Andebol</option>

        <option value="voleibol">Voleibol</option>

        <option value="basquetebol">Basquetebol</option>

        <option value="tenis">Ténis</option>

        <option value="padel">Padel</option>

      </>

    )}



    {form.mainCategory === "crianca" && (

      <>

        <option value="running">Running</option>

        <option value="trail">Trail</option>

        <option value="Futsal">Futsal</option>

        <option value="futebol">Futebol</option>

        <option value="turf">Turf</option>

        <option value="casual">Casual</option>

      </>

    )}



    {form.mainCategory === "acessorios" && (

      <>

        <option value="bolas">Bolas</option>

        <option value="luvas">Luvas</option>

        <option value="meias">Meias</option>

        <option value="mochilas">Mochilas</option>

        <option value="bones">Bon&eacute;s</option>

        <option value="trail-running">Trail/Running</option>

        <option value="verao">Ver&atilde;o</option>

        <option value="outros">Outros</option>

      </>

    )}



    {form.mainCategory === "textil" && (

      <>

        <option value="homem">Homem</option>

        <option value="mulher">Mulher</option>

        <option value="crianca">Criança</option>

        <option value="brama">BRAMA</option>
        <option value="outlet">Outlet</option>

      </>

    )}



  </select>

)}



            <input

              type="file"

              accept="image/*"

              onChange={handleImageUpload}

            />



            <input

  placeholder="Imagem 1 URL"

  onChange={(e) =>

    setForm({

      ...form,

      images: [

        e.target.value,

        form.images[1],

        form.images[2],

        form.images[3]

      ]

    })

  }

/>



<input

  placeholder="Imagem 2 URL"

  onChange={(e) =>

    setForm({

      ...form,

      images: [

        form.images[0],

        e.target.value,

        form.images[2],

        form.images[3]

      ]

    })

  }

/>



<input

  placeholder="Imagem 3 URL"

  onChange={(e) =>

    setForm({

      ...form,

      images: [

        form.images[0],

        form.images[1],

        e.target.value,

        form.images[3]

      ]

    })

  }

/>



<input

  placeholder="Imagem 4 URL"

  onChange={(e) =>

    setForm({

      ...form,

      images: [

        form.images[0],

        form.images[1],

        form.images[2],

        e.target.value

      ]

    })

  }

/>



            <textarea

              placeholder="Descri&ccedil;&atilde;o"

              value={form.description}

              onChange={(e) =>

                setForm({ ...form, description: e.target.value })

              }

            />



            <input

              placeholder="Tamanhos (35,36,37)"

              onChange={(e) =>

                setForm({

                  ...form,

                  sizes: e.target.value.split(",")

                })

              }

            />



            <button onClick={addProduct}>

  Guardar Produto

</button>



          </div>

        )}

</section>

        {/* PRODUTOS */}

      

        <div className="product-filters-bar">
  <span className="filters-label">Filtrar por:</span>

  <div className="product-filters-left">
    <div className="filter-dropdown">
      <button
        type="button"
        className="filter-btn"
        onClick={() => setSizeFilterOpen(!sizeFilterOpen)}
      >
        Tamanho <span>&#9662;</span>
      </button>

      {sizeFilterOpen && (
        <div className="filter-dropdown-menu">
          <button
            type="button"
            className={!filterSize ? "filter-option active" : "filter-option"}
            onClick={() => {
              setFilterSize("");
              setSizeFilterOpen(false);
            }}
          >
            Todos os tamanhos
          </button>

          {[
            {
              title: "Roupa",
              sizes: availableSizes.filter((size) => {
                const value = String(size).trim().toUpperCase();

                const especiais = [
                  "BREVEMENTE",
                  "JR",
                  "ML",
                  "ONE SIZE",
                  "T5",
                  "T5 FUTEBOL",
                  "T5 VOLEIBOL",
                  "T58",
                  "T62",
                  "T62 FUTSAL",
                ];

                const isEspecial = especiais.includes(value);

                const tamanhosRoupaNumericos = [
                  "1",
                  "2",
                  "3",
                  "4",
                  "4-6",
                  "5",
                  "6",
                  "7",
                  "8",
                  "8-10",
                  "9",
                  "10",
                  "11",
                  "12",
                  "14",
                ];

                const isRoupaNumerico =
                  tamanhosRoupaNumericos.includes(value);

                const isCalcado =
                  !isRoupaNumerico &&
                  /^\d{1,2}(?:[.,]\d+)?(?:\s*-\s*\d{1,2}(?:[.,]\d+)?)?$/.test(value);

                return (
                  isRoupaNumerico ||
                  (!isEspecial && !isCalcado)
                );
              }),
            },
            {
              title: "Calçado",
              sizes: availableSizes.filter((size) => {
                const value = String(size).trim().toUpperCase();

                const tamanhosRoupaNumericos = [
                  "1",
                  "2",
                  "3",
                  "4",
                  "4-6",
                  "5",
                  "6",
                  "7",
                  "8",
                  "8-10",
                  "9",
                  "10",
                  "11",
                  "12",
                  "14",
                ];

                return (
                  !tamanhosRoupaNumericos.includes(value) &&
                  /^\d{1,2}(?:[.,]\d+)?(?:\s*-\s*\d{1,2}(?:[.,]\d+)?)?$/.test(value)
                );
              }),
            },
            {
              title: "Tamanhos especiais",
              sizes: availableSizes.filter((size) => {
                const value = String(size).trim().toUpperCase();

                return [
                  "BREVEMENTE",
                  "JR",
                  "ML",
                  "ONE SIZE",
                  "T5",
                  "T5 FUTEBOL",
                  "T5 VOLEIBOL",
                  "T58",
                  "T62",
                  "T62 FUTSAL",
                ].includes(value);
              }),
            },
          ].map((group) =>
            group.sizes.length > 0 ? (
              <div className="filter-size-group" key={group.title}>
                <div className="filter-size-group-title">
                  {group.title}
                </div>

                <div className="filter-size-options">
                  {group.sizes.map((size) => (
                    <button
                      type="button"
                      key={String(size)}
                      className={
                        filterSize === String(size)
                          ? "filter-option active"
                          : "filter-option"
                      }
                      onClick={() => {
                        setFilterSize(String(size));
                        setSizeFilterOpen(false);
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            ) : null
          )}
        </div>
      )}
    </div>

    <div className="filter-dropdown">
      <button
        type="button"
        className="filter-btn"
        onClick={() => setPriceFilterOpen(!priceFilterOpen)}
      >
        Pre&#231;o <span>&#9662;</span>
      </button>

      {priceFilterOpen && (
        <div className="filter-dropdown-menu price-filter-menu">
          <button
            type="button"
            className={!priceFilter ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPriceFilter("");
              setPriceFilterOpen(false);
            }}
          >
            Todos os pre&#231;os
          </button>

          <button
            type="button"
            className={priceFilter === "0-25" ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPriceFilter("0-25");
              setPriceFilterOpen(false);
            }}
          >
            At&#233; 25 &#8364;
          </button>

          <button
            type="button"
            className={priceFilter === "25-50" ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPriceFilter("25-50");
              setPriceFilterOpen(false);
            }}
          >
            25 &#8364; - 50 &#8364;
          </button>

          <button
            type="button"
            className={priceFilter === "50-100" ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPriceFilter("50-100");
              setPriceFilterOpen(false);
            }}
          >
            50 &#8364; - 100 &#8364;
          </button>

          <button
            type="button"
            className={priceFilter === "100-150" ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPriceFilter("100-150");
              setPriceFilterOpen(false);
            }}
          >
            100 &#8364; - 150 &#8364;
          </button>

          <button
            type="button"
            className={priceFilter === "150+" ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPriceFilter("150+");
              setPriceFilterOpen(false);
            }}
          >
            Mais de 150 &#8364;
          </button>
        </div>
      )}
    </div>

    <div className="filter-dropdown">
      <button
        type="button"
        className="filter-btn"
        onClick={() => setPromoFilterOpen(!promoFilterOpen)}
      >
        Promo&#231;&#245;es <span>&#9662;</span>
      </button>

      {promoFilterOpen && (
        <div className="filter-dropdown-menu promo-filter-menu">
          <button
            type="button"
            className={!promoFilter ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPromoFilter("");
              setPromoFilterOpen(false);
            }}
          >
            Todas
          </button>

          <button
            type="button"
            className={promoFilter === "promo" ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPromoFilter("promo");
              setPromoFilterOpen(false);
            }}
          >
            Em promo&#231;&#227;o
          </button>

          <button
            type="button"
            className={promoFilter === "no-promo" ? "filter-option active" : "filter-option"}
            onClick={() => {
              setPromoFilter("no-promo");
              setPromoFilterOpen(false);
            }}
          >
            Sem promo&#231;&#227;o
          </button>
        </div>
      )}
    </div>
  </div>

  <div className="filter-dropdown sort-dropdown">
    <button
      type="button"
      className="sort-btn"
      onClick={() => setSortOpen(!sortOpen)}
    >
      Ordenar por <span>&#9662;</span>
    </button>

    {sortOpen && (
      <div className="filter-dropdown-menu sort-filter-menu">
        <button
          type="button"
          className={!sortOption || sortOption === "relevant" ? "filter-option active" : "filter-option"}
          onClick={() => {
            setSortOption("relevant");
            setSortOpen(false);
          }}
        >
          Mais relevantes
        </button>

        <button
          type="button"
          className={sortOption === "price-asc" ? "filter-option active" : "filter-option"}
          onClick={() => {
            setSortOption("price-asc");
            setSortOpen(false);
          }}
        >
          Pre&#231;o: menor para maior
        </button>

        <button
          type="button"
          className={sortOption === "price-desc" ? "filter-option active" : "filter-option"}
          onClick={() => {
            setSortOption("price-desc");
            setSortOpen(false);
          }}
        >
          Pre&#231;o: maior para menor
        </button>

        <button
          type="button"
          className={sortOption === "name-asc" ? "filter-option active" : "filter-option"}
          onClick={() => {
            setSortOption("name-asc");
            setSortOpen(false);
          }}
        >
          Nome: A-Z
        </button>

        <button
          type="button"
          className={sortOption === "name-desc" ? "filter-option active" : "filter-option"}
          onClick={() => {
            setSortOption("name-desc");
            setSortOpen(false);
          }}
        >
          Nome: Z-A
        </button>
      </div>
    )}
  </div>


  <details className="faq-home faq-in-filters">
  <summary>
    <span>Perguntas Frequentes</span>
    <span className="faq-toggle" aria-hidden="true">+</span>
  </summary>

  <div className="faq-list">
    <button type="button" className="faq-close" aria-label="Fechar Perguntas Frequentes" onClick={(e) => { e.currentTarget.closest("details").open = false; }}>&times;</button>
    <div className="faq-item">
      <h3>Os produtos Joma s&atilde;o originais?</h3>
      <p>
        Sim. A JomaBasto Store &eacute; revendedora oficial da Joma em Portugal e
        comercializa exclusivamente produtos originais da marca.
      </p>
    </div>

    <div className="faq-item">
      <h3>Quanto tempo demora a entrega?</h3>
      <p>
        As encomendas s&atilde;o expedidas rapidamente atrav&eacute;s dos CTT, com entrega
        normalmente entre 3 a 8 dias &uacute;teis em Portugal Continental.
      </p>
    </div>

    <div className="faq-item">
      <h3>Posso trocar ou devolver um artigo?</h3>
      <p>
        Sim. Dispõe de até 15 dias para solicitar a troca ou devolução, de
        acordo com a nossa política de trocas.
      </p>
    </div>

    <div className="faq-item">
      <h3>Os portes s&atilde;o gratuitos?</h3>
      <p>
        Sim. Os portes s&atilde;o gratuitos para encomendas superiores a 70 &euro;.
      </p>
    </div>
  </div>
</details></div>

  {category !== "all" && (
    <button
      type="button"
      className="back-home-button"
      onClick={() => {
        setCategory("all");
        setSubCategory("");
        navigate("/");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      ←
    </button>
  )}
<div className={`products-grid ${category === "all" ? "hide-home-products" : ""}`}>

  {Array.isArray(sortedProducts) &&

    sortedProducts.map((p, index) => {



      return (

        <div

  className={`card ${isAdmin && (!sortOption || sortOption === "relevant") ? "admin-draggable-card" : ""}`}
  draggable={isAdmin && (!sortOption || sortOption === "relevant")}
  onDragStart={(event) => {
    if (!isAdmin || (sortOption && sortOption !== "relevant")) return;
    setDraggedProductId(String(p._id));
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", String(p._id));
  }}
  onDragOver={(event) => {
    if (isAdmin && (!sortOption || sortOption === "relevant")) {
      event.preventDefault();
      event.dataTransfer.dropEffect = "move";
    }
  }}
  onDrop={(event) => {
    event.preventDefault();
    const sourceId = event.dataTransfer.getData("text/plain") || draggedProductId;
    handleProductDrop(p._id, sourceId);
  }}
  onDragEnd={() => setDraggedProductId(null)}
  style={{
    ...(isAdmin && (!sortOption || sortOption === "relevant") ? { cursor: "grab" } : {}),
    ...(draggedProductId === String(p._id) ? { opacity: 0.55 } : {})
  }}

  key={p._id}

  ref={index === 0 ? firstProductRef : null}

>



          {/* IMAGEM PRINCIPAL COM ALTERNATIVA AO PASSAR O RATO */}
          <div className="product-image-hover-gallery">
            <img
              className="product-image-primary"
              src={getListingImage(p.images?.[0])}
              alt={p.name}
              loading="lazy"
              onClick={() => { window.history.pushState({}, "", `/produto/${p._id}`); openGallery(p); }}
              style={{
                cursor: "pointer",
                width: "160px",
                height: "160px",
                maxWidth: "160px",
                objectFit: "cover",
                borderRadius: "8px",
                display: "block",
                margin: "0 auto"
              }}
            />
            {Array.isArray(p.images) && p.images.length > 1 && (
              <img
                className="product-image-alternate"
                src={getHighQualityImage(p.images[1])}
                alt={`${p.name} - imagem alternativa`}
                loading="lazy"
                onClick={() => { window.history.pushState({}, "", `/produto/${p._id}`); openGallery(p); }}
              />
            )}
          </div>
<div className="product-header">

  <h3>{p.name}</h3>



  {!p.promoPrice && !p.promocao && (

    <span className="price-inline">

      {p.price} &euro;

    </span>

  )}

</div>



<div className="product-price">



  {p.promoPrice ? (

    <>

      <p className="old-price">

        {p.price} &euro;

      </p>



      <p className="promo-price">

        {p.promoPrice} &euro;

      </p>



      <span className="discount-badge">

        -

        {Math.round(

          ((p.price - p.promoPrice) / p.price) * 100

        )}

        %

      </span>

    </>

  ) : null}



</div>



<div className="stock-favorite">



  <span className="stock-ok">

      &#10003; Em stock

  </span>



  <button onClick={() => toggleFavorite(p)} className="favorite-btn">

    <FaHeart />

  </button>



</div>





{isAdmin && (

  <div className="product-actions">



    <button onClick={() => editProduct(p)}>

      Editar

    </button>



    <button onClick={() => setPromocao(p._id)}>

      {p.promocao ? "Remover PROMOÇÃO" : "PROMOÇÃO"}

    </button>



    <button onClick={() => deleteProduct(p._id)}>

      Apagar

    </button>



  </div>

)}



        </div>

      );

    })}

</div>



{/* FAVORITOS */}

{showFavorites && (

  <div className="cart-overlay">

    <div className="cart">

      <h2>Favoritos</h2>



      <button onClick={() => setShowFavorites(false)}>

        {t("close")}

      </button>



      {favorites.length === 0 && (

        <p>Sem favoritos</p>

      )}



      {favorites.map((item) => (

  <div key={item._id} style={{ display: "flex", gap: "15px", marginBottom: "15px" }}>

    

    <img

      src={item.images?.[0]}

      alt={item.name}

      style={{

        width: "80px",

        height: "80px",

        objectFit: "cover",

        borderRadius: "8px"

      }}

    />



    <div className="cart-info">

  <p>{item.name}</p>

  <p>{item.price} &euro;</p>

</div>



  </div>

))}

    </div>

  </div>

)}



      {/* CARRINHO */}

      {cartOpen && (

  <div className="cart-overlay">

    <div className="cart cart-main">

      <h2>{t("cart")}</h2>



      <button onClick={() => setCartOpen(false)}>

        {t("close")}

      </button>



      <button

  onClick={() => {

    setCartOpen(false);

    window.location.href = "/checkout";

  }}

>

  {t("checkout")}

</button>



      {cart.length === 0 && <p>{t("emptyCart")}</p>}



      {cart.map((item, index) => (

  <div key={index} className="cart-item">
  {item.images?.[0] && (
    <div className="cart-item-image-wrap">
      <img
        src={item.images[0]}
        alt={item.name}
        className="cart-item-image"
      />
    </div>
  )}



    <p>{item.name}</p>

    <p>{item.price} &euro;</p>



    <p>{t("size")}: {item.size}</p>

    <p>{t("quantity")}: {item.qty || 1}</p>



    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>

      

      <button

        onClick={() => {

          setCart((prev) =>

            prev.map((p, i) =>

              i === index && (p.qty || 1) > 1

                ? { ...p, qty: p.qty - 1 }

                : p

            )

          );

        }}

      >

        -

      </button>



      <span>{item.qty || 1}</span>



      <button

        onClick={() => {

          setCart((prev) =>

            prev.map((p, i) =>

              i === index

                ? { ...p, qty: (p.qty || 1) + 1 }

                : p

            )

          );

        }}

      >

        +

      </button>



    </div>



    <button onClick={() => removeFromCart(index)}>

      {t("remove")}

    </button>



  </div>

))}



      <hr style={{ margin: "20px 0" }} />



{cupaoAtivo && (
  <div style={{ margin: "16px 0", padding: "12px", border: "1px solid #ddd", borderRadius: "8px" }}>
    <label htmlFor="cupao-carrinho" style={{ display: "block", marginBottom: "8px", fontWeight: "bold" }}>
      C&oacute;digo promocional
    </label>
    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
      <input
        id="cupao-carrinho"
        type="text"
        value={codigoCupao}
        placeholder="Introduza o código"
        onChange={(e) => {
          setCodigoCupao(e.target.value);
          setCupaoValidado(null);
          setCupaoErro("");
          sessionStorage.removeItem("codigoCupao");
        }}
        style={{ flex: "1", minWidth: "150px", padding: "10px" }}
      />
      <button
        type="button"
        onClick={validarCupaoCarrinho}
        disabled={aValidarCupao || !codigoCupao.trim()}
      >
        {aValidarCupao ? "A validar..." : "Validar cupão"}
      </button>
    </div>
    {cupaoErro && <p style={{ color: "#c62828" }}>{cupaoErro}</p>}
    {cupaoValidado && (
      <p style={{ color: Number(cupaoValidado.desconto) > 0 ? "#238636" : "#c62828" }}>
        {Number(cupaoValidado.desconto) > 0
          ? `Cupão aplicado! Desconto de ${cupaoValidado.percentagem}%.`
          : "Este cupão não é aplicável aos artigos do carrinho."}
      </p>
    )}
  </div>
)}

<p>

  <strong>{t("subtotal")}:</strong> {cartTotal.toFixed(2)} &euro;

</p>



<p>

  <strong>{t("shipping")}:</strong>{" "}

  {shippingCost === 0 ? (

    <span style={{ color: "green" }}>{t("free")}</span>

  ) : (

    `${shippingCost.toFixed(2)} €`

  )}

</p>




{cupaoValidado && Number(cupaoValidado.desconto) > 0 && (
  <p style={{ color: "#238636" }}>
    Desconto ({cupaoValidado.percentagem}%): -{cupaoValidado.desconto.toFixed(2)} &euro;
  </p>
)}

<h3>{t("total")}: {totalComCupao.toFixed(2)} &euro;</h3>



{cartTotal < 70 && cartTotal > 0 && (

  <p style={{ color: "#e30613", fontSize: "14px" }}>

    {t("freeShippingRemaining", { amount: (70 - cartTotal).toFixed(2) })}

  </p>

)}



    </div>

  </div>

)}



{/* GALERIA DO PRODUTO */}

{selectedProduct && (

  <div

    className="cart-overlay"

    onClick={() => {

      setSelectedProduct(null);

      setSelectedSize(null);

    }}

  >

    <div

      className="cart"

      onClick={(e) => e.stopPropagation()}

      style={{

        width: "90%",

        maxWidth: "900px",

      }}

    >

      <h2>{selectedProduct.name}</h2>



{selectedProduct.reference && (

  <p

    style={{

      fontSize: "14px",

      margin: "5px 0 15px",

      color: "#666",

    }}

  >

    Referência: {selectedProduct.reference}

  </p>

)}



<p

  style={{

    fontSize: "16px",

    margin: "15px 0",

    lineHeight: "1.5",

    color: "#444",

  }}

>

  {selectedProduct.description}

</p>



      <h3 style={{ marginTop: "10px" }}>Tamanhos</h3>



      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>

        {selectedProduct.sizes?.map((size) => {
  const controlaStock = Array.isArray(selectedProduct.stockBySize) && selectedProduct.stockBySize.length > 0;
  const stockTamanho = controlaStock
    ? Number(selectedProduct.stockBySize?.find(
        (item) => String(item.size) === String(size)
      )?.stock ?? 0)
    : null;
  const indisponivel = controlaStock && stockTamanho <= 0;

  return (
    <button
      key={size}
      disabled={indisponivel}
      onClick={() => setSelectedSize(size)}
      style={{
        padding: "8px 12px",
        borderRadius: "6px",
        border: selectedSize === size ? "2px solid #1d4ed8" : "1px solid #ccc",
        background: selectedSize === size ? "#1d4ed8" : "white",
        color: selectedSize === size ? "white" : "black",
        cursor: indisponivel ? "not-allowed" : "pointer",
        opacity: indisponivel ? 0.45 : 1,
      }}
    >
      {size}{controlaStock ? ` \u00B7 ${stockTamanho} dispon\u00EDveis` : ""}
    </button>
  );
})}

      </div>



      {/* IMAGEM GRANDE */}

      <img

        src={getHighQualityImage(selectedProduct?.images?.[activeImage])}

        alt=""

        style={{

          width: "100%",
          borderRadius: "10px",
          marginBottom: "10px",
        }}
      />

      {/* MINIATURAS */}

      <div className="gallery">

        {selectedProduct?.images?.map((img, i) => (

          <img

            key={i}

            src={getHighQualityImage(img)}

            className="gallery-image"

            alt=""

            onClick={() => setActiveImage(i)}

            style={{

              cursor: "pointer",

              opacity: activeImage === i ? 1 : 0.6,

              border:

                activeImage === i

                  ? "2px solid #1d4ed8"

                  : "none",

            }}

          />

        ))}

      </div>



      {/* BOTÃO ADICIONAR AO CARRINHO */}

      <button className="add-to-cart-btn"

        onClick={() => {

          if (!selectedSize) {

            alert("Escolhe um tamanho");

            return;

          }



          addToCart({

  ...selectedProduct,

  size: selectedSize,

});



setSelectedProduct(null);

setSelectedSize(null);

        }}

        style={{

          marginTop: "15px",

          padding: "10px 15px",

          border: "none",

          background: "#1d4ed8",

          color: "white",

          borderRadius: "8px",

          cursor: "pointer",

          width: "100%",

        }}

      >

        Adicionar ao carrinho

      </button>



      {/* BOTÃO WHATSAPP */}

<button

  onClick={() => {

    const mensagem = `Olá, gostaria de saber se têm disponível o produto ${selectedProduct.name}.

${selectedProduct.reference ? `Referência: ${selectedProduct.reference}` : ""}

${selectedSize ? `Tamanho: ${selectedSize}` : ""}`;



    window.open(

      `https://wa.me/351924176159?text=${encodeURIComponent(mensagem)}`,

      "_blank"

    );

  }}

  style={{

    marginTop: "10px",

    padding: "10px 15px",

    border: "none",

    background: "#25D366",

    color: "white",

    borderRadius: "8px",

    cursor: "pointer",

    width: "100%",

  }}

>

  Perguntar no WhatsApp

</button>



      {/* FECHAR */}

      <button

        onClick={() => {

          setSelectedProduct(null);

          setSelectedSize(null);

        }}

        style={{

          marginTop: "10px",

          padding: "10px 15px",

          border: "none",

          background: "#444",

          color: "white",

          borderRadius: "8px",

          cursor: "pointer",

          width: "100%",

        }}

      >

        {t("close")}

      </button>

    </div>

  </div>

)}

{showLogin && (
  <AuthModal
    mode="login"
    email={email}
    password={password}
    registerName={registerName}
    registerEmail={registerEmail}
    registerPassword={registerPassword}
    registerTelefone={registerTelefone}
    registerMorada={registerMorada}
    registerCodigoPostal={registerCodigoPostal}
    registerLocalidade={registerLocalidade}
    registerNif={registerNif}
    setEmail={setEmail}
    setPassword={setPassword}
    setRegisterName={setRegisterName}
    setRegisterEmail={setRegisterEmail}
    setRegisterPassword={setRegisterPassword}
     showForgotPassword={showForgotPassword}
    setShowForgotPassword={setShowForgotPassword}
    forgotPassword={forgotPassword}
    forgotPasswordEmail={forgotPasswordEmail}
    setForgotPasswordEmail={setForgotPasswordEmail}
    login={login}
    register={register}
    onClose={() => setShowLogin(false)}
    onSwitch={() => {
      setShowLogin(false);
      setShowRegister(true);
    }}
  />
)}
{showRegister && (
  <AuthModal
    mode="register"
    email={email}
    password={password}
    registerName={registerName}
    registerEmail={registerEmail}
    registerPassword={registerPassword}
    registerTelefone={registerTelefone}
    registerMorada={registerMorada}
    registerCodigoPostal={registerCodigoPostal}
    registerLocalidade={registerLocalidade}
    registerNif={registerNif}
    setEmail={setEmail}
    setPassword={setPassword}
    setRegisterName={setRegisterName}
    setRegisterEmail={setRegisterEmail}
    setRegisterPassword={setRegisterPassword}
    login={login}
    register={register}
    onClose={() => setShowRegister(false)}
    onSwitch={() => {
      setShowRegister(false);
      setShowLogin(true);
    }}
  />
)}
{showAccount && (

  <div

    style={{

      position: "fixed",

      top: 0,

      left: 0,

      width: "100%",

      height: "100%",

      background: "rgba(0,0,0,0.6)",

      display: "flex",

      justifyContent: "center",

      alignItems: "center",

      zIndex: 9999

    }}

  >



    <div

      style={{

        background:"#fff",

        padding:"30px",

        borderRadius:"12px",

        width:"90%",

        maxWidth:"500px"

      }}

    >



      <h2>A Minha Conta</h2>



      <p>

        <b>Nome:</b> {user?.name}

      </p>



      <p>

        <b>Email:</b> {user?.email}

      </p>



      <hr />



      <h3>As minhas encomendas</h3>



      <div

  style={{

    maxHeight: "250px",

    overflowY: "auto",

    marginTop: "10px"

  }}

>

{orders.length === 0 ? (
  <p>Ainda não existem encomendas.</p>
) : (
  orders.map((order) => (
    <div
      key={order._id}
      style={{
        borderBottom: "1px solid #ddd",
        padding: "10px 0"
      }}
    >
      <b>Encomenda #{order._id}</b>
      <br />
      Estado: {order.estado}
    </div>
  ))
)}</div>




      <button

        onClick={() => setShowAccount(false)}

      >

        {t("close")}

      </button>



      <button

        onClick={handleLogout}

      >

        Terminar sess&atilde;o

      </button>



    </div>



  </div>

)}






<footer className="footer">



  <div className="footer-content">



    <div className="footer-block footer-brand">

  <img

    src="/jomabasto.png"

    alt="JomaBasto"

    className="footer-logo"

  />



  <p>Revendedor Oficial Joma em Portugal</p>

</div>



    <div className="footer-block">

  <FiTruck size={28} />

  <h5>Portes</h5>

  <p>Grátis acima de 70 &euro;</p>

</div>



<div className="footer-block">

  <FiPackage size={28} />

  <h5>Envios</h5>

  <p>Correio Registado CTT</p>

</div>



<div className="footer-block">

  <FiRefreshCw size={28} />

  <h5>Trocas</h5>

  <p>até 15 dias</p>

</div>



<div className="footer-block">

  <FiShield size={28} />

  <h5>Pagamentos</h5>

  <p>100% Seguros</p>

</div>



<div className="footer-block">

  <FiMail size={22} />



  <a

    href="mailto:apoio@jomabasto.com"

    className="footer-contact"

  >

    apoio@jomabasto.com

  </a>



  <FiPhone

    size={22}

    style={{ marginTop: "12px" }}

  />



  <a

    href="tel:+351924176159"

    className="footer-contact"

  >

    924 176 159

  </a>

</div>



  </div>



  <div className="footer-bottom">

  <p>Copyright © {new Date().getFullYear()} JomaBasto</p>



    <div className="footer-links">

      <a href="/quem-somos">Quem Somos</a>

      <a href="/condicoes-de-utilizacao">Condições de utilização</a>

      <a href="/avisos-legais">Avisos Legais</a>

      <a href="/politica-de-privacidade">Pol&iacute;tica de Privacidade</a>

      <a className="footer-cookie-settings" href="/politica-de-cookies">Pol&iacute;tica de Cookies</a>

      <a href="/politica-de-devolucoes">Pol&iacute;tica de Devolu&ccedil;&otilde;es e Trocas</a>

      <span className="footer-cookie-separator">|</span>

      <a href="/politica-de-cookies">Alterar as configurações de cookies</a>



</div>



<div className="footer-social">



  <span>Segue-nos</span>



  <a

    href="https://facebook.com/jomabasto"

    target="_blank"

    rel="noreferrer"

  >

    <FaFacebookF />

  </a>



  <a

    href="https://instagram.com/jomabasto"

    target="_blank"

    rel="noreferrer"

  >

    <FaInstagram />

  </a>



  <a

    href="https://youtube.com/jomabasto"

    target="_blank"

    rel="noreferrer"

  >

    <FaYoutube />

  </a>



  <a

    href="https://tiktok.com/@jomabasto"

    target="_blank"

    rel="noreferrer"

  >

    <FaTiktok />

  </a>



</div>



</div>



</footer>
{activeInfoModal && (
  <div
    className="info-modal-overlay"
    onClick={() => setActiveInfoModal(null)}
  >
    <section
      className="info-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="info-modal-title"
      onClick={(event) => event.stopPropagation()}
    >
      <button
        type="button"
        className="info-modal-close"
        onClick={() => setActiveInfoModal(null)}
        aria-label="Fechar"
      >
        —”
      </button>

      {activeInfoModal === "contacto" && (
        <>
          <h2 id="info-modal-title">Contacto</h2>
          <p>Estamos dispon&#237;veis para ajudar com as suas encomendas, produtos e outras questões.</p>
          <h3>Fale connosco</h3>
          <p><strong>Email:</strong> <a href="mailto:apoio@jomabasto.com">apoio@jomabasto.com</a></p>
          <p><strong>Horário de atendimento:</strong> dias úteis, das 09:00 às 18:00.</p>
          <h3>Perguntas frequentes</h3>
          <h4>Os produtos Joma s&atilde;o originais?</h4>
          <p>Sim. A JomaBasto Store &eacute; revendedora oficial da Joma em Portugal e comercializa exclusivamente produtos originais da marca.</p>

          <h4>Quanto tempo demora a entrega?</h4>
          <p>As encomendas s&atilde;o expedidas rapidamente atrav&eacute;s dos CTT, com entrega normalmente entre 3 a 8 dias &uacute;teis em Portugal Continental.</p>

          <h4>Posso trocar ou devolver um artigo?</h4>
          <p>Sim. Dispõe de até 15 dias para solicitar a troca ou devolução, de acordo com a nossa política de trocas.</p>

          <h4>Os portes s&atilde;o gratuitos?</h4>
          <p>Sim. Os portes s&atilde;o gratuitos para encomendas superiores a 70 &euro;.</p>
        </>
      )}

      {activeInfoModal === "loja" && (
        <>
          <h2 id="info-modal-title">Localizador de loja</h2>
          <p><strong>JomaBasto</strong></p>
          <p>Avenida da Igreja, Loja 4</p>
          <p>4880-231 Mondim de Basto, Portugal</p>
          <p><strong>Telefone:</strong> <a href="tel:+351924176159">924 176 159</a></p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=JomaBasto%2C+Avenida+da+Igreja%2C+Loja+4%2C+4880-231+Mondim+de+Basto"
            target="_blank"
            rel="noreferrer"
          >
            Ver localização no mapa
          </a>
        </>
      )}

      {activeInfoModal === "distribuidores" && (
        <>
          <h2 id="info-modal-title">Distribuidores</h2>
          <p>A JomaBasto está disponível para colaborar com clubes, equipas desportivas, empresas e instituições.</p>
          <p>Se pretende adquirir equipamentos ou conhecer condições de fornecimento para o seu clube ou organização, entre em contacto connosco.</p>
          <p><strong>Email:</strong> <a href="mailto:apoio@jomabasto.com">apoio@jomabasto.com</a></p>
          <p><strong>Telefone:</strong> <a href="tel:+351924176159">924 176 159</a></p>
        </>
      )}
    </section>
  </div>
)}
</div>

);

}















































import './categories-posters.css';








