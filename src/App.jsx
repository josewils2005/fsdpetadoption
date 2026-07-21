import React, { useState } from 'react';
import { 
  Heart, 
  Tag, 
  Sparkles, 
  RotateCcw, 
  Edit3, 
  CheckCircle2, 
  Info, 
  Image as ImageIcon,
  ShieldCheck,
  Camera,
  PawPrint,
  LogOut,
  User,
  Search,
  X,
  Plus,
  Calendar,
  Activity,
  Syringe,
  MapPin,
  Compass,
  FileText,
  Home,
  Clock,
  Briefcase,
  DollarSign,
  Send,
  MessageSquare
} from 'lucide-react';

/**
 * 🐾 Pet Verse - Bring Home a BestFriend
 * 
 * Features:
 * 1. User Authentication (Login/Register mock session).
 * 2. Clickable Pet Titles opening Detailed Modal (DOB, Breed, Medical History, Vaccination, Live Geolocation).
 * 3. 🏠 Pet Boarding & Sitting Portal:
 *    - Short-duration pet boarding requests for traveling owners.
 *    - Post new boarding requests with travel dates, reasons, and allowances.
 *    - Offer to pet-sit / board pets for away owners.
 * 4. Pet Registration with auto-increment IDs.
 * 5. Swiper Match Maker & All Pets Gallery Grid.
 */
export default function App() {
  // ==========================================
  // ⚙️ AUTHENTICATION STATE
  // ==========================================
  const [currentUser, setCurrentUser] = useState(null);
  const [isSignUp, setIsSignUp] = useState(false);
  const [authName, setAuthName] = useState('');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');

  // ==========================================
  // ⚙️ TABS & MODAL STATE
  // ==========================================
  const [activeTab, setActiveTab] = useState('gallery'); // 'gallery' | 'match' | 'boarding' | 'register'
  const [matchMessage, setMatchMessage] = useState(null);
  const [selectedPetModal, setSelectedPetModal] = useState(null);
  const [selectedBoardingModal, setSelectedBoardingModal] = useState(null); // boarding offer modal
  const [userCoords, setUserCoords] = useState({ lat: null, lng: null, status: 'idle', address: 'Central Pet Shelter, Green Valley Way' });

  // ==========================================
  // ⚙️ BOARDING FORM STATE
  // ==========================================
  const [boardingPetName, setBoardingPetName] = useState('');
  const [boardingCategory, setBoardingCategory] = useState('Dog');
  const [boardingStartDate, setBoardingStartDate] = useState('');
  const [boardingEndDate, setBoardingEndDate] = useState('');
  const [boardingReason, setBoardingReason] = useState('');
  const [boardingAllowance, setBoardingAllowance] = useState('');
  const [boardingInstructions, setBoardingInstructions] = useState('');

  // Boarding offer form
  const [sitterName, setSitterName] = useState('');
  const [sitterPhone, setSitterPhone] = useState('');
  const [sitterNote, setSitterNote] = useState('');

  // ==========================================
  // ⚙️ REGISTRATION FORM STATE
  // ==========================================
  const [petName, setPetName] = useState('');
  const [category, setCategory] = useState('Dog');
  const [breed, setBreed] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('Male');
  const [weight, setWeight] = useState('');
  const [status, setStatus] = useState('Available for Adoption');
  const [imageUrl, setImageUrl] = useState('');
  const [description, setDescription] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');
  const [vaccinationDetails, setVaccinationDetails] = useState('');

  // ==========================================
  // ⚙️ GALLERY SEARCH & FILTER STATE
  // ==========================================
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('All');

  // ==========================================
  // ⚙️ SWIPE MATCH MAKER INDEX
  // ==========================================
  const [swipeIndex, setSwipeIndex] = useState(0);
  const [likedPetIds, setLikedPetIds] = useState(new Set());

  // Categories
  const categories = [
    { name: 'Dog', emoji: '🐶' },
    { name: 'Cat', emoji: '🐱' },
    { name: 'Rabbit', emoji: '🐰' },
    { name: 'Bird', emoji: '🦜' },
    { name: 'Reptile', emoji: '🦎' }
  ];

  // Quick Preset Sample Images
  const samplePetPacks = [
    { label: '🐶 Golden Pup', category: 'Dog', main: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80' },
    { label: '🐱 Fluffy Cat', category: 'Cat', main: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80' },
    { label: '🐰 Cute Bunny', category: 'Rabbit', main: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80' },
    { label: '🦜 Macaw Parrot', category: 'Bird', main: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=80' }
  ];

  // ==========================================
  // ⚙️ CENTRAL PETS LIST STATE
  // ==========================================
  const [petsList, setPetsList] = useState([
    {
      id: 'PET-101',
      name: 'Barnaby',
      category: 'Dog',
      breed: 'Golden Retriever',
      dob: '2022-04-15',
      gender: 'Male',
      weight: '28 kg',
      status: 'Available for Adoption',
      imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
      description: 'Barnaby is a highly energetic Golden Retriever who loves morning jogs, playing fetch, and cuddling on the sofa in the evening.',
      medicalHistory: 'Regular annual vet checkup completed. Spayed/Neutered, flea/tick treatment up to date, microchipped.',
      vaccinationDetails: 'DHPP (Up to Date), Rabies (Valid thru Apr 2026), Bordetella (Up to Date).',
      shelterLocation: 'Pet Verse Sanctuary, Zone A, Bay 12 (12.9716° N, 77.5946° E)'
    },
    {
      id: 'PET-102',
      name: 'Bella',
      category: 'Cat',
      breed: 'Siamese',
      dob: '2021-11-20',
      gender: 'Female',
      weight: '4.2 kg',
      status: 'Available for Adoption',
      imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
      description: 'Bella is a quiet Siamese cat with piercing blue eyes. She enjoys basking in warm sunny spots and gets along great with other indoor pets.',
      medicalHistory: 'Spayed, dental cleaning in Nov 2025, FIV/FeLV negative.',
      vaccinationDetails: 'FVRCP (Up to Date), Rabies (Valid thru Nov 2026).',
      shelterLocation: 'Pet Verse Haven, Cattery Room 3 (12.9802° N, 77.5990° E)'
    },
    {
      id: 'PET-103',
      name: 'Oliver',
      category: 'Rabbit',
      breed: 'Holland Lop',
      dob: '2023-02-10',
      gender: 'Male',
      weight: '1.8 kg',
      status: 'Adopted / Pending',
      imageUrl: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80',
      description: 'Oliver is a sweet white rabbit who is extremely friendly. He loves fresh clover, carrots, and gentle head scratches.',
      medicalHistory: 'Neutered, regular GI stasis preventive diet, healthy teeth check.',
      vaccinationDetails: 'RHDV2 Vaccine (Up to Date).',
      shelterLocation: 'Pet Verse Haven, Meadow Enclosure (12.9650° N, 77.5890° E)'
    },
    {
      id: 'PET-104',
      name: 'Rio',
      category: 'Bird',
      breed: 'Scarlet Macaw',
      dob: '2020-08-05',
      gender: 'Male',
      weight: '1.1 kg',
      status: 'Available for Adoption',
      imageUrl: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=80',
      description: 'Rio is a vibrant Macaw parrot who knows how to say hello! He has a colorful personality and is looking for a lively environment.',
      medicalHistory: 'Avian health panel passed, feather inspection healthy, beak trimmed.',
      vaccinationDetails: 'Polyomavirus Vaccine (Up to Date).',
      shelterLocation: 'Pet Verse Sanctuary, Aviary Wing 2 (12.9780° N, 77.6010° E)'
    },
    {
      id: 'PET-105',
      name: 'Spike',
      category: 'Reptile',
      breed: 'Bearded Dragon',
      dob: '2023-06-14',
      gender: 'Male',
      weight: '450 g',
      status: 'Available for Adoption',
      imageUrl: 'https://images.unsplash.com/photo-1629812456605-4a044aa38fbc?auto=format&fit=crop&w=800&q=80',
      description: 'Spike is a friendly and calm Bearded Dragon who loves basking under warm lights, eating leafy greens, and climbing on small branches.',
      medicalHistory: 'Parasite screen negative, calcium supplementation routine active.',
      vaccinationDetails: 'Not Applicable for Reptile Species.',
      shelterLocation: 'Pet Verse Sanctuary, Terrarium Suite 4 (12.9730° N, 77.5920° E)'
    }
  ]);

  // ==========================================
  // ⚙️ PET BOARDING LISTINGS STATE
  // ==========================================
  const [boardingListings, setBoardingListings] = useState([
    {
      id: 'BOARD-1',
      petName: 'Barnaby',
      category: 'Dog',
      ownerName: 'Sarah Jenkins',
      imageUrl: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=800&q=80',
      startDate: '2026-08-05',
      endDate: '2026-08-12',
      reason: 'Summer Family Vacation',
      allowance: 'All Food & Treats Provided + $20/day Allowance',
      instructions: 'Requires 2 walks daily (morning & evening) and loves backyard fetch.',
      location: 'Downtown District'
    },
    {
      id: 'BOARD-2',
      petName: 'Bella',
      category: 'Cat',
      ownerName: 'David Miller',
      imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
      startDate: '2026-08-01',
      endDate: '2026-08-05',
      reason: 'Out-of-State Business Conference',
      allowance: 'Premium Wet Food & Litter Box Provided',
      instructions: 'Indoor cat, prefers quiet homes. Morning feeding at 8 AM.',
      location: 'Westside Gardens'
    },
    {
      id: 'BOARD-3',
      petName: 'Spike',
      category: 'Reptile',
      ownerName: 'Elena Rostova',
      imageUrl: 'https://images.unsplash.com/photo-1629812456605-4a044aa38fbc?auto=format&fit=crop&w=800&q=80',
      startDate: '2026-08-10',
      endDate: '2026-08-14',
      reason: 'Weekend Destination Wedding',
      allowance: 'Automated Heat Lamp Setup + $15/day',
      instructions: 'Feed fresh greens once daily and verify water dish.',
      location: 'Greenwood Heights'
    }
  ]);

  // ==========================================
  // 📍 GEOLOCATION DETECTION LOGIC
  // ==========================================
  const detectLocation = () => {
    if ('geolocation' in navigator) {
      setUserCoords(prev => ({ ...prev, status: 'loading' }));
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const lat = position.coords.latitude.toFixed(4);
          const lng = position.coords.longitude.toFixed(4);
          setUserCoords({
            lat,
            lng,
            status: 'success',
            address: `Live GPS: ${lat}° N, ${lng}° E (Your Device Location)`
          });
        },
        () => {
          setUserCoords({
            lat: null,
            lng: null,
            status: 'error',
            address: 'GPS Permission Denied. Showing Local Pet Shelter Location: 12.9716° N, 77.5946° E'
          });
        }
      );
    }
  };

  const openPetModal = (pet) => {
    setSelectedPetModal(pet);
    detectLocation();
  };

  // ==========================================
  // 🎯 EVENT HANDLERS
  // ==========================================
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) {
      alert('Please fill out all credentials');
      return;
    }
    const name = authName.trim() || 'Pet Lover';
    setCurrentUser({ name, email: authEmail.trim() });
    setAuthName('');
    setAuthEmail('');
    setAuthPassword('');
  };

  const handleLogout = () => {
    setCurrentUser(null);
  };

  // Post Boarding Request Handler
  const handleBoardingSubmit = (e) => {
    e.preventDefault();
    if (!boardingPetName.trim() || !boardingStartDate || !boardingEndDate) {
      alert('Please enter Pet Name and Boarding Dates!');
      return;
    }

    const selectedPet = petsList.find(p => p.name.toLowerCase() === boardingPetName.trim().toLowerCase());
    const fallbackImage = selectedPet ? selectedPet.imageUrl : samplePetPacks[0].main;

    const newBoardingListing = {
      id: `BOARD-${boardingListings.length + 1}`,
      petName: boardingPetName.trim(),
      category: boardingCategory,
      ownerName: currentUser ? currentUser.name : 'Traveling Pet Owner',
      imageUrl: fallbackImage,
      startDate: boardingStartDate,
      endDate: boardingEndDate,
      reason: boardingReason.trim() || 'Short-term Absence / Vacation',
      allowance: boardingAllowance.trim() || 'Food & Supplies Provided',
      instructions: boardingInstructions.trim() || 'Regular care & attention requested.',
      location: 'Local Neighborhood'
    };

    setBoardingListings([newBoardingListing, ...boardingListings]);

    // Reset Form
    setBoardingPetName('');
    setBoardingCategory('Dog');
    setBoardingStartDate('');
    setBoardingEndDate('');
    setBoardingReason('');
    setBoardingAllowance('');
    setBoardingInstructions('');

    setMatchMessage(`🎉 Boarding Request Posted! Sitters can now view and offer to pet-sit ${newBoardingListing.petName}!`);
    setTimeout(() => setMatchMessage(null), 4000);
  };

  // Offer to Pet Sit Handler
  const handleOfferPetSit = (e) => {
    e.preventDefault();
    if (!sitterName.trim() || !sitterPhone.trim()) {
      alert('Please provide your Name and Contact Phone!');
      return;
    }

    const item = selectedBoardingModal;
    setSelectedBoardingModal(null);

    setMatchMessage(`🤝 Boarding Offer Sent to ${item.ownerName}! They will contact you shortly at ${sitterPhone}.`);
    setTimeout(() => setMatchMessage(null), 4500);

    setSitterName('');
    setSitterPhone('');
    setSitterNote('');
  };

  // Register New Pet
  const handlePetRegister = (e) => {
    e.preventDefault();
    if (!petName.trim()) {
      alert('Please fill out the Pet Name!');
      return;
    }

    const numericIds = petsList
      .map(p => {
        const parts = p.id.split('-');
        return parts.length > 1 ? parseInt(parts[1], 10) : NaN;
      })
      .filter(num => !isNaN(num));
    
    const maxId = numericIds.length > 0 ? Math.max(...numericIds) : 105;
    const nextId = maxId + 1;
    const generatedId = `PET-${nextId}`;

    const newPet = {
      id: generatedId,
      name: petName.trim(),
      category,
      breed: breed.trim() || 'Mixed / Standard',
      dob: dob || 'Unknown',
      gender: gender || 'Male',
      weight: weight.trim() || 'Not specified',
      status,
      imageUrl: imageUrl.trim() || activePack.main,
      description: description.trim() || 'No description provided. Eagerly waiting for a warm companion!',
      medicalHistory: medicalHistory.trim() || 'Spayed/Neutered, General Health Exam Passed.',
      vaccinationDetails: vaccinationDetails.trim() || 'Up to Date on Core Vaccinations.',
      shelterLocation: 'Pet Verse Sanctuary (Registered by User)'
    };

    setPetsList([newPet, ...petsList]);

    setPetName('');
    setBreed('');
    setDob('');
    setWeight('');
    setCategory('Dog');
    setStatus('Available for Adoption');
    setImageUrl('');
    setDescription('');
    setMedicalHistory('');
    setVaccinationDetails('');

    setActiveTab('gallery');
  };

  const handleSwipe = (liked) => {
    const swipedPet = petsList[swipeIndex];
    if (liked) {
      setLikedPetIds(new Set([...likedPetIds, swipedPet.id]));
      setMatchMessage(`🎉 Congratulations! You matched with ${swipedPet.name}!`);
      setTimeout(() => setMatchMessage(null), 3500);
    }
    setSwipeIndex(swipeIndex + 1);
  };

  const activePack = samplePetPacks.find(p => p.category.toLowerCase() === category.toLowerCase()) || samplePetPacks[0];

  const filteredPets = petsList.filter(pet => {
    const matchesSearch = pet.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          pet.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (pet.breed && pet.breed.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedFilter === 'All' || pet.category === selectedFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <>
      {/* 🐾 BACKGROUND LAYER */}
      <div className="bg-ambient-layer">
        <div className="bg-orb bg-orb-1" />
        <div className="bg-orb bg-orb-2" />
        <div className="bg-orb bg-orb-3" />
      </div>

      {/* ========================================== */}
      {/* 🔑 AUTHENTICATION VIEW */}
      {/* ========================================== */}
      {!currentUser ? (
        <div style={styles.authWrapper} className="animate-fade-in">
          <div style={styles.authHeader}>
            <div style={styles.headerIconBg}>
              <PawPrint size={34} color="#4f46e5" />
            </div>
            <h1 style={styles.authTitle}>Welcome to Pet Verse</h1>
            <p style={styles.authSubtitle}>Bring Home a BestFriend</p>
          </div>

          <div style={styles.authCard}>
            <h2 style={styles.authCardTitle}>{isSignUp ? 'Create Account' : 'Sign In'}</h2>
            
            <form onSubmit={handleAuthSubmit} style={styles.form}>
              {isSignUp && (
                <div style={styles.fieldGroup}>
                  <label style={styles.label}>Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    value={authName}
                    onChange={(e) => setAuthName(e.target.value)}
                    style={styles.input}
                    required
                  />
                </div>
              )}

              <div style={styles.fieldGroup}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              <div style={styles.fieldGroup}>
                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  placeholder="••••••••"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  style={styles.input}
                  required
                />
              </div>

              <button type="submit" style={styles.submitBtn}>
                {isSignUp ? 'Sign Up' : 'Log In'}
              </button>
            </form>

            <div style={styles.authToggleRow}>
              <span>{isSignUp ? 'Already have an account?' : "Don't have an account?"}</span>
              <button 
                onClick={() => setIsSignUp(!isSignUp)} 
                style={styles.authToggleBtn}
              >
                {isSignUp ? 'Sign In' : 'Sign Up'}
              </button>
            </div>
          </div>
        </div>
      ) : (
        // ==========================================
        // 🐾 DASHBOARD PORTAL
        // ==========================================
        <div style={styles.appWrapper}>
          {/* LOGGED IN NAVBAR */}
          <header style={styles.header}>
            <div style={styles.headerLeft}>
              <div style={styles.headerIconBg}>
                <PawPrint size={34} color="#4f46e5" />
              </div>
              <div>
                <div style={styles.headerBadge}>🐾 Pet Verse</div>
                <h1 style={styles.title}>Bring Home a BestFriend</h1>
              </div>
            </div>

            <div style={styles.headerRight}>
              <div style={styles.userInfo}>
                <User size={18} color="#4f46e5" />
                <span style={styles.userName}>{currentUser.name}</span>
              </div>
              <button onClick={handleLogout} style={styles.logoutBtn} title="Log Out">
                <LogOut size={16} />
                <span>Logout</span>
              </button>
            </div>
          </header>

          {/* DYNAMIC TAB CONTROLS WITH NEW PET BOARDING TAB */}
          <nav style={styles.tabNavBar}>
            <button 
              onClick={() => setActiveTab('gallery')}
              style={{
                ...styles.tabBtn,
                ...(activeTab === 'gallery' ? styles.tabBtnActive : {})
              }}
            >
              🖼️ View Gallery
            </button>

            <button 
              onClick={() => setActiveTab('match')}
              style={{
                ...styles.tabBtn,
                ...(activeTab === 'match' ? styles.tabBtnActive : {})
              }}
            >
              💖 Match Maker
            </button>

            <button 
              onClick={() => setActiveTab('boarding')}
              style={{
                ...styles.tabBtn,
                ...(activeTab === 'boarding' ? styles.tabBtnActive : {})
              }}
            >
              🏠 Pet Boarding & Sitting
            </button>

            <button 
              onClick={() => setActiveTab('register')}
              style={{
                ...styles.tabBtn,
                ...(activeTab === 'register' ? styles.tabBtnActive : {})
              }}
            >
              📝 Register Pet
            </button>
          </nav>

          {/* GLOBAL NOTIFICATION TOAST */}
          {matchMessage && (
            <div style={styles.toastMatch} className="animate-fade-in">
              <Sparkles size={18} color="#ffffff" />
              <span>{matchMessage}</span>
            </div>
          )}

          {/* ========================================== */}
          {/* 🖼️ TAB 1: VIEW ALL PETS GALLERY */}
          {/* ========================================== */}
          {activeTab === 'gallery' && (
            <section className="animate-fade-in">
              <div style={styles.filterContainer}>
                <div style={styles.searchWrapper}>
                  <Search size={18} color="#64748b" style={styles.searchIcon} />
                  <input
                    type="text"
                    placeholder="Search pets by name, breed or ID..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    style={styles.searchInput}
                  />
                </div>

                <div style={styles.filterChipsRow}>
                  <button 
                    onClick={() => setSelectedFilter('All')}
                    style={{
                      ...styles.filterChip,
                      ...(selectedFilter === 'All' ? styles.filterChipActive : {})
                    }}
                  >
                    🐾 All Species
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.name}
                      onClick={() => setSelectedFilter(cat.name)}
                      style={{
                        ...styles.filterChip,
                        ...(selectedFilter === cat.name ? styles.filterChipActive : {})
                      }}
                    >
                      {cat.emoji} {cat.name}s
                    </button>
                  ))}
                </div>
              </div>

              {filteredPets.length > 0 ? (
                <div className="gallery-grid">
                  {filteredPets.map((pet) => {
                    const isAvail = pet.status === 'Available for Adoption';
                    return (
                      <article key={pet.id} className="gallery-card">
                        <div 
                          className="gallery-img-container" 
                          onClick={() => openPetModal(pet)}
                          title="Click to view full medical details & location"
                        >
                          <img src={pet.imageUrl} alt={pet.name} className="gallery-img" />
                          
                          <div style={{
                            ...styles.statusBadgeOverlay,
                            ...(isAvail ? styles.statusBadgeGreen : styles.statusBadgeRed)
                          }}>
                            <span style={{
                              ...styles.statusDot,
                              backgroundColor: isAvail ? '#10b981' : '#f43f5e'
                            }} />
                            {pet.status}
                          </div>
                        </div>

                        <div style={styles.galleryCardBody}>
                          <div style={styles.galleryCardHeader}>
                            <h3 
                              style={styles.clickablePetTitle} 
                              onClick={() => openPetModal(pet)}
                              title="Click for full medical, vaccination & location details"
                            >
                              {pet.name}
                            </h3>
                            <span style={styles.galleryCardTag}>{pet.id}</span>
                          </div>
                          
                          <div style={styles.galleryCategoryBadge}>
                            <span>{pet.category} • {pet.breed || 'Standard'}</span>
                          </div>

                          <p style={styles.galleryCardDesc}>{pet.description}</p>

                          <div style={styles.galleryCardFooter}>
                            <button 
                              onClick={() => openPetModal(pet)}
                              style={styles.galleryDetailsBtn}
                            >
                              <Info size={16} />
                              View Medical & Geolocation Details
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>
              ) : (
                <div style={styles.emptyStateCard}>
                  <Info size={40} color="#64748b" />
                  <h3>No pets match your criteria</h3>
                  <p>Try refining your search terms or selecting another species filter.</p>
                </div>
              )}
            </section>
          )}

          {/* ========================================== */}
          {/* 💖 TAB 2: SWIPE MATCH MAKER */}
          {/* ========================================== */}
          {activeTab === 'match' && (
            <section className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={styles.matchIntro}>
                <h2>💖 Find Your Match</h2>
                <p>Click the pet's photo/title for full health records, or click 💖 to match!</p>
              </div>

              {swipeIndex < petsList.length ? (
                <div className="swipe-card-container">
                  <div className="swipe-card-wrapper">
                    <div 
                      className="swipe-img-container" 
                      onClick={() => openPetModal(petsList[swipeIndex])}
                    >
                      <img 
                        src={petsList[swipeIndex].imageUrl} 
                        alt={petsList[swipeIndex].name} 
                        className="swipe-img" 
                      />
                      <div style={{
                        ...styles.statusBadgeOverlay,
                        ...(petsList[swipeIndex].status === 'Available for Adoption' ? styles.statusBadgeGreen : styles.statusBadgeRed)
                      }}>
                        {petsList[swipeIndex].status}
                      </div>
                    </div>

                    <div style={styles.galleryCardBody}>
                      <div style={styles.galleryCardHeader}>
                        <h3 
                          style={styles.clickablePetTitle}
                          onClick={() => openPetModal(petsList[swipeIndex])}
                        >
                          {petsList[swipeIndex].name}
                        </h3>
                        <span style={styles.galleryCardTag}>{petsList[swipeIndex].id}</span>
                      </div>
                      
                      <div style={styles.galleryCategoryBadge}>
                        <span>{petsList[swipeIndex].category} • {petsList[swipeIndex].breed || 'Standard'}</span>
                      </div>

                      <p style={styles.galleryCardDesc}>{petsList[swipeIndex].description}</p>
                    </div>
                  </div>

                  <div className="swipe-actions-row">
                    <button 
                      onClick={() => handleSwipe(false)} 
                      style={{ ...styles.swipeBtnCircle, backgroundColor: '#f1f5f9', border: '1px solid #cbd5e1' }}
                    >
                      <X size={26} color="#475569" />
                    </button>
                    <button 
                      onClick={() => handleSwipe(true)} 
                      style={{ ...styles.swipeBtnCircle, backgroundColor: '#ffe4e6', border: '1px solid #fda4af' }}
                    >
                      <Heart size={26} color="#e11d48" fill="#e11d48" />
                    </button>
                  </div>
                </div>
              ) : (
                <div style={styles.emptyStateCard}>
                  <Sparkles size={48} color="#4f46e5" />
                  <h3>You've seen everyone!</h3>
                  <p>Register new pets to expand your match maker deck or review gallery.</p>
                  <button onClick={() => setSwipeIndex(0)} style={styles.restartBtn}>
                    <RotateCcw size={16} />
                    Restart Matching
                  </button>
                </div>
              )}
            </section>
          )}

          {/* ========================================== */}
          {/* 🏠 TAB 3: PET BOARDING & SITTING (NEW) */}
          {/* ========================================== */}
          {activeTab === 'boarding' && (
            <section className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {/* Boarding Intro */}
              <div style={styles.boardingBanner}>
                <div style={styles.boardingBannerIcon}>
                  <Home size={32} color="#4f46e5" />
                </div>
                <div>
                  <h2 style={{ fontSize: '1.5rem', fontWeight: '800', color: '#0f172a' }}>🏠 Short-Term Pet Boarding & Sitting</h2>
                  <p style={{ color: '#475569', fontSize: '0.92rem' }}>Traveling or away? List your pet for temporary care, or volunteer to pet-sit for neighbors!</p>
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '2rem' }}>
                {/* FORM: Post Boarding Request */}
                <div style={styles.cardPanel}>
                  <div style={styles.panelHeader}>
                    <h3 style={styles.panelTitle}>✈️ Post Short-Term Boarding Request</h3>
                    <p style={styles.panelSubtitle}>Owners away for trips can request temporary care.</p>
                  </div>

                  <form onSubmit={handleBoardingSubmit} style={styles.form}>
                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>
                        Pet Name <span style={styles.required}>*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Barnaby, Bella"
                        value={boardingPetName}
                        onChange={(e) => setBoardingPetName(e.target.value)}
                        style={styles.input}
                        required
                      />
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Species Category</label>
                      <select
                        value={boardingCategory}
                        onChange={(e) => setBoardingCategory(e.target.value)}
                        style={styles.select}
                      >
                        {categories.map((cat) => (
                          <option key={cat.name} value={cat.name}>
                            {cat.emoji} {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div style={styles.fieldGroup}>
                        <label style={styles.label}>Start Date *</label>
                        <input
                          type="date"
                          value={boardingStartDate}
                          onChange={(e) => setBoardingStartDate(e.target.value)}
                          style={styles.input}
                          required
                        />
                      </div>

                      <div style={styles.fieldGroup}>
                        <label style={styles.label}>End Date *</label>
                        <input
                          type="date"
                          value={boardingEndDate}
                          onChange={(e) => setBoardingEndDate(e.target.value)}
                          style={styles.input}
                          required
                        />
                      </div>
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Reason for Absence</label>
                      <input
                        type="text"
                        placeholder="e.g. Vacation Trip, Business Conference, Out of Town"
                        value={boardingReason}
                        onChange={(e) => setBoardingReason(e.target.value)}
                        style={styles.input}
                      />
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Allowance / Supplies Provided</label>
                      <input
                        type="text"
                        placeholder="e.g. All Food Provided + $20/day Allowance"
                        value={boardingAllowance}
                        onChange={(e) => setBoardingAllowance(e.target.value)}
                        style={styles.input}
                      />
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Special Care Instructions</label>
                      <textarea
                        placeholder="e.g. Requires 2 daily walks, indoor quiet space, morning feeding..."
                        value={boardingInstructions}
                        onChange={(e) => setBoardingInstructions(e.target.value)}
                        style={styles.textarea}
                        rows={2}
                      />
                    </div>

                    <button type="submit" style={styles.submitBtn}>
                      <Send size={18} />
                      Post Boarding Request
                    </button>
                  </form>
                </div>

                {/* LISTINGS: Active Short-Term Boarding Requests */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: '800', color: '#0f172a' }}>
                    📋 Active Pet Boarding Requests ({boardingListings.length})
                  </h3>

                  {boardingListings.map((item) => (
                    <article key={item.id} className="boarding-card">
                      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                        <img 
                          src={item.imageUrl} 
                          alt={item.petName} 
                          style={{ width: '75px', height: '75px', borderRadius: '20px', objectFit: 'cover' }} 
                        />
                        <div style={{ flex: 1 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#0f172a' }}>{item.petName}</h4>
                            <span className="boarding-dates-badge">
                              <Clock size={12} />
                              {item.startDate} to {item.endDate}
                            </span>
                          </div>
                          <span style={{ fontSize: '0.82rem', color: '#64748b', fontWeight: '600' }}>
                            Owner: {item.ownerName} • {item.location}
                          </span>
                        </div>
                      </div>

                      <div style={{ background: '#f8fafc', padding: '0.85rem 1rem', borderRadius: '14px', border: '1px solid #e2e8f0', fontSize: '0.88rem', color: '#334155' }}>
                        <p style={{ fontWeight: '700', color: '#4338ca', marginBottom: '0.2rem' }}>
                          ✈️ Reason: {item.reason}
                        </p>
                        <p style={{ color: '#059669', fontWeight: '600' }}>
                          💵 {item.allowance}
                        </p>
                        <p style={{ marginTop: '0.3rem', fontSize: '0.83rem', color: '#64748b' }}>
                          Care: {item.instructions}
                        </p>
                      </div>

                      <button 
                        onClick={() => setSelectedBoardingModal(item)}
                        style={styles.offerSitBtn}
                      >
                        <MessageSquare size={16} />
                        🤝 Offer to Pet Sit / Board {item.petName}
                      </button>
                    </article>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* ========================================== */}
          {/* 📝 TAB 4: REGISTER NEW PET FORM */}
          {/* ========================================== */}
          {activeTab === 'register' && (
            <section style={{ maxWidth: '650px', margin: '0 auto', width: '100%' }} className="animate-fade-in">
              <div style={styles.cardPanel}>
                <div style={styles.panelHeader}>
                  <h2 style={styles.panelTitle}>📋 Register a New Pet</h2>
                  <p style={styles.panelSubtitle}>Add your pet with medical and health records to Pet Verse!</p>
                </div>

                <form onSubmit={handlePetRegister} style={styles.form}>
                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>
                      Pet Name <span style={styles.required}>*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g., Barnaby, Bella, Oliver"
                      value={petName}
                      onChange={(e) => setPetName(e.target.value)}
                      style={styles.input}
                      required
                    />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Category</label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        style={styles.select}
                      >
                        {categories.map((cat) => (
                          <option key={cat.name} value={cat.name} style={styles.selectOption}>
                            {cat.emoji} {cat.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Breed</label>
                      <input
                        type="text"
                        placeholder="e.g., Golden Retriever, Siamese"
                        value={breed}
                        onChange={(e) => setBreed(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Date of Birth (DOB)</label>
                      <input
                        type="date"
                        value={dob}
                        onChange={(e) => setDob(e.target.value)}
                        style={styles.input}
                      />
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Gender</label>
                      <select
                        value={gender}
                        onChange={(e) => setGender(e.target.value)}
                        style={styles.select}
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                      </select>
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Weight</label>
                      <input
                        type="text"
                        placeholder="e.g., 12 kg, 400 g"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        style={styles.input}
                      />
                    </div>
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>Adoption Status</label>
                    <div style={styles.radioGroup}>
                      <label 
                        style={{
                          ...styles.radioCard,
                          ...(status === 'Available for Adoption' ? styles.radioCardAvailableActive : {})
                        }}
                      >
                        <input
                          type="radio"
                          name="adoptionStatus"
                          value="Available for Adoption"
                          checked={status === 'Available for Adoption'}
                          onChange={(e) => setStatus(e.target.value)}
                          style={styles.hiddenRadio}
                        />
                        <span style={styles.radioIndicatorGreen}></span>
                        <div>
                          <div style={styles.radioTitle}>Available for Adoption</div>
                          <div style={styles.radioDesc}>Ready for immediate home matching</div>
                        </div>
                      </label>

                      <label 
                        style={{
                          ...styles.radioCard,
                          ...(status === 'Adopted / Pending' ? styles.radioCardAdoptedActive : {})
                        }}
                      >
                        <input
                          type="radio"
                          name="adoptionStatus"
                          value="Adopted / Pending"
                          checked={status === 'Adopted / Pending'}
                          onChange={(e) => setStatus(e.target.value)}
                          style={styles.hiddenRadio}
                        />
                        <span style={styles.radioIndicatorRed}></span>
                        <div>
                          <div style={styles.radioTitle}>Adopted / Pending</div>
                          <div style={styles.radioDesc}>Application under review or adopted</div>
                        </div>
                      </label>
                    </div>
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>Medical History</label>
                    <input
                      type="text"
                      placeholder="e.g., Spayed/Neutered, Annual Dental Checkup Completed"
                      value={medicalHistory}
                      onChange={(e) => setMedicalHistory(e.target.value)}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>Vaccination Details</label>
                    <input
                      type="text"
                      placeholder="e.g., Rabies (Up to Date), DHPP, FVRCP"
                      value={vaccinationDetails}
                      onChange={(e) => setVaccinationDetails(e.target.value)}
                      style={styles.input}
                    />
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>
                      Pet Image URL <span style={styles.optional}>(Optional)</span>
                    </label>
                    <div style={styles.inputWithIconWrapper}>
                      <ImageIcon size={18} style={styles.inputIcon} />
                      <input
                        type="url"
                        placeholder="https://images.unsplash.com/photo-..."
                        value={imageUrl}
                        onChange={(e) => setImageUrl(e.target.value)}
                        style={{ ...styles.input, paddingLeft: '2.5rem' }}
                      />
                    </div>

                    <div style={styles.presetPickersRow}>
                      <span style={styles.presetPickerTitle}>
                        📸 Quick Pick Real Pet Photography:
                      </span>
                      <div style={styles.presetButtonsFlex}>
                        {samplePetPacks.map((pack, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => {
                              setImageUrl(pack.main);
                              setCategory(pack.category);
                            }}
                            style={styles.presetChipBtn}
                          >
                            <Camera size={12} />
                            {pack.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div style={styles.fieldGroup}>
                    <label style={styles.label}>Description / Bio</label>
                    <textarea
                      placeholder="Share pet personality, playful traits, or story..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      style={styles.textarea}
                      rows={3}
                    />
                  </div>

                  <div style={styles.buttonRow}>
                    <button type="submit" style={styles.submitBtn}>
                      <Plus size={18} />
                      Register Pet with Medical Records
                    </button>
                  </div>
                </form>
              </div>
            </section>
          )}

          {/* ========================================== */}
          {/* 🪟 DETAILED PET MEDICAL MODAL */}
          {/* ========================================== */}
          {selectedPetModal && (
            <div className="modal-backdrop" onClick={() => setSelectedPetModal(null)}>
              <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={() => setSelectedPetModal(null)}>
                  <X size={20} color="#0f172a" />
                </button>

                <div className="modal-header-banner">
                  <img 
                    src={selectedPetModal.imageUrl} 
                    alt={selectedPetModal.name} 
                    className="modal-banner-img" 
                  />
                  <div style={{
                    ...styles.statusBadgeOverlay,
                    ...(selectedPetModal.status === 'Available for Adoption' ? styles.statusBadgeGreen : styles.statusBadgeRed)
                  }}>
                    {selectedPetModal.status}
                  </div>
                </div>

                <div className="modal-body">
                  <div className="modal-title-row">
                    <div>
                      <h2 className="modal-pet-name">{selectedPetModal.name}</h2>
                      <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '600' }}>
                        {selectedPetModal.breed || 'Standard Breed'} • {selectedPetModal.category}
                      </span>
                    </div>
                    <span style={styles.tagIdBadge}>{selectedPetModal.id}</span>
                  </div>

                  <div className="modal-grid-info">
                    <div className="modal-info-item">
                      <span className="modal-info-label">Date of Birth</span>
                      <span className="modal-info-val">
                        <Calendar size={13} style={{ display: 'inline', marginRight: '4px', color: '#4f46e5' }} />
                        {selectedPetModal.dob || '12 May 2022'}
                      </span>
                    </div>

                    <div className="modal-info-item">
                      <span className="modal-info-label">Gender</span>
                      <span className="modal-info-val">{selectedPetModal.gender || 'Male'}</span>
                    </div>

                    <div className="modal-info-item">
                      <span className="modal-info-label">Weight</span>
                      <span className="modal-info-val">{selectedPetModal.weight || '25 kg'}</span>
                    </div>

                    <div className="modal-info-item">
                      <span className="modal-info-label">Health Status</span>
                      <span className="modal-info-val" style={{ color: '#059669' }}>
                        <ShieldCheck size={13} style={{ display: 'inline', marginRight: '4px' }} />
                        Verified
                      </span>
                    </div>
                  </div>

                  <div className="modal-section-box">
                    <span className="modal-section-title">
                      <FileText size={18} color="#4f46e5" />
                      About {selectedPetModal.name}
                    </span>
                    <p style={{ fontSize: '0.92rem', color: '#334155', lineHeight: '1.55' }}>
                      {selectedPetModal.description}
                    </p>
                  </div>

                  <div className="modal-section-box">
                    <span className="modal-section-title">
                      <Activity size={18} color="#e11d48" />
                      Medical History & Checkups
                    </span>
                    <p style={{ fontSize: '0.9rem', color: '#475569', fontWeight: '500' }}>
                      {selectedPetModal.medicalHistory || 'Spayed/Neutered, annual checkups complete, microchipped, healthy teeth check passed.'}
                    </p>
                  </div>

                  <div className="modal-section-box">
                    <span className="modal-section-title">
                      <Syringe size={18} color="#059669" />
                      Vaccination Details
                    </span>
                    <p style={{ fontSize: '0.9rem', color: '#047857', fontWeight: '600' }}>
                      {selectedPetModal.vaccinationDetails || 'Up to date on core vaccines (Rabies, DHPP / FVRCP). Next booster in 2026.'}
                    </p>
                  </div>

                  <div className="modal-section-box" style={{ background: '#eef2ff', borderColor: '#c7d2fe' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span className="modal-section-title" style={{ color: '#3730a3' }}>
                        <MapPin size={18} color="#4f46e5" />
                        Current Geolocation & Shelter Address
                      </span>
                      <button onClick={detectLocation} style={styles.refreshGpsBtn}>
                        <Compass size={14} />
                        Detect Live GPS
                      </button>
                    </div>

                    <p style={{ fontSize: '0.92rem', color: '#312e81', fontWeight: '600' }}>
                      📍 {selectedPetModal.shelterLocation || 'Pet Verse Sanctuary, Central Sanctuary (12.9716° N, 77.5946° E)'}
                    </p>
                    
                    {userCoords.address && (
                      <div style={styles.liveGpsChip}>
                        <span>{userCoords.address}</span>
                      </div>
                    )}
                  </div>

                  <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                    <button 
                      onClick={() => {
                        setSelectedPetModal(null);
                        setMatchMessage(`Matched with ${selectedPetModal.name}!`);
                        setTimeout(() => setMatchMessage(null), 3000);
                      }}
                      style={styles.modalMatchBtn}
                    >
                      <Heart size={18} fill="white" />
                      Match & Adopt {selectedPetModal.name}
                    </button>
                    <button onClick={() => setSelectedPetModal(null)} style={styles.modalCloseFooterBtn}>
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ========================================== */}
          {/* 🤝 PET SITTING / BOARDING OFFER MODAL */}
          {/* ========================================== */}
          {selectedBoardingModal && (
            <div className="modal-backdrop" onClick={() => setSelectedBoardingModal(null)}>
              <div className="modal-content" style={{ maxWidth: '520px' }} onClick={(e) => e.stopPropagation()}>
                <button className="modal-close-btn" onClick={() => setSelectedBoardingModal(null)}>
                  <X size={20} color="#0f172a" />
                </button>

                <div className="modal-body">
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <img 
                      src={selectedBoardingModal.imageUrl} 
                      alt={selectedBoardingModal.petName} 
                      style={{ width: '64px', height: '64px', borderRadius: '16px', objectFit: 'cover' }} 
                    />
                    <div>
                      <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#0f172a' }}>
                        Offer Pet Sitting for {selectedBoardingModal.petName}
                      </h3>
                      <span style={{ fontSize: '0.85rem', color: '#64748b' }}>
                        Owner: {selectedBoardingModal.ownerName} ({selectedBoardingModal.startDate} to {selectedBoardingModal.endDate})
                      </span>
                    </div>
                  </div>

                  <form onSubmit={handleOfferPetSit} style={styles.form}>
                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Your Name *</label>
                      <input
                        type="text"
                        placeholder="Enter your name"
                        value={sitterName}
                        onChange={(e) => setSitterName(e.target.value)}
                        style={styles.input}
                        required
                      />
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Contact Phone / Mobile *</label>
                      <input
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={sitterPhone}
                        onChange={(e) => setSitterPhone(e.target.value)}
                        style={styles.input}
                        required
                      />
                    </div>

                    <div style={styles.fieldGroup}>
                      <label style={styles.label}>Message to Owner (Optional)</label>
                      <textarea
                        placeholder="Share your experience with pets, availability, or house location..."
                        value={sitterNote}
                        onChange={(e) => setSitterNote(e.target.value)}
                        style={styles.textarea}
                        rows={3}
                      />
                    </div>

                    <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem' }}>
                      <button type="submit" style={styles.modalMatchBtn}>
                        <Send size={16} />
                        Send Pet Boarding Offer
                      </button>
                      <button type="button" onClick={() => setSelectedBoardingModal(null)} style={styles.modalCloseFooterBtn}>
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              </div>
            </div>
          )}

          <footer style={styles.footer}>
            <p>🐾 Pet Verse • Bring Home a BestFriend</p>
          </footer>
        </div>
      )}
    </>
  );
}

// ==========================================
// 🎨 INLINE STYLES
// ==========================================
const styles = {
  authWrapper: {
    maxWidth: '420px',
    margin: '10vh auto 0 auto',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  authHeader: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.75rem',
  },
  authTitle: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '2.2rem',
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: '-0.02em',
  },
  authSubtitle: {
    fontSize: '1.05rem',
    color: '#4f46e5',
    fontWeight: '700',
  },
  authCard: {
    background: 'rgba(255, 255, 255, 0.94)',
    backdropFilter: 'blur(20px)',
    borderRadius: '28px',
    border: '1px solid rgba(226, 232, 240, 0.9)',
    padding: '2.25rem 2rem',
    boxShadow: '0 25px 50px -12px rgba(15, 23, 42, 0.1)',
  },
  authCardTitle: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.5rem',
    fontWeight: '800',
    marginBottom: '1.5rem',
    textAlign: 'center',
    color: '#0f172a',
  },
  authToggleRow: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
    marginTop: '1.25rem',
    fontSize: '0.88rem',
    color: '#64748b',
  },
  authToggleBtn: {
    background: 'none',
    border: 'none',
    color: '#4f46e5',
    fontWeight: '700',
    cursor: 'pointer',
    fontSize: '0.88rem',
  },
  appWrapper: {
    maxWidth: '1000px',
    margin: '0 auto',
    padding: '1rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '2rem',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '1.25rem',
    padding: '1.25rem 2rem',
    background: 'rgba(255, 255, 255, 0.9)',
    backdropFilter: 'blur(20px)',
    borderRadius: '28px',
    border: '1px solid rgba(226, 232, 240, 0.9)',
    boxShadow: '0 20px 45px -15px rgba(15, 23, 42, 0.08)',
  },
  headerLeft: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
  },
  userInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    background: '#f1f5f9',
    padding: '0.5rem 1rem',
    borderRadius: '16px',
    border: '1px solid #cbd5e1',
  },
  userName: {
    fontWeight: '700',
    fontSize: '0.88rem',
    color: '#1e293b',
  },
  logoutBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.5rem 1rem',
    background: '#ffe4e6',
    color: '#be123c',
    border: '1px solid #fecdd3',
    borderRadius: '16px',
    cursor: 'pointer',
    fontWeight: '700',
    fontSize: '0.88rem',
    transition: 'all 0.2s ease',
  },
  headerIconBg: {
    width: '60px',
    height: '60px',
    borderRadius: '20px',
    background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.12), rgba(168, 85, 247, 0.12))',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(99, 102, 241, 0.3)',
    boxShadow: '0 8px 16px rgba(99, 102, 241, 0.12)',
  },
  headerBadge: {
    display: 'inline-block',
    fontSize: '0.75rem',
    fontWeight: '700',
    color: '#4f46e5',
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
    marginBottom: '0.2rem',
  },
  title: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.6rem',
    fontWeight: '800',
    color: '#0f172a',
    letterSpacing: '-0.02em',
  },
  tabNavBar: {
    display: 'flex',
    justifyContent: 'center',
    gap: '0.4rem',
    background: 'rgba(255, 255, 255, 0.85)',
    padding: '0.4rem',
    borderRadius: '22px',
    border: '1px solid rgba(226, 232, 240, 0.9)',
    maxWidth: '650px',
    margin: '0 auto',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)',
  },
  tabBtn: {
    flex: 1,
    padding: '0.75rem 0.85rem',
    border: 'none',
    background: 'transparent',
    color: '#475569',
    fontWeight: '700',
    fontSize: '0.85rem',
    borderRadius: '16px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    whiteSpace: 'nowrap',
  },
  tabBtnActive: {
    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    color: '#ffffff',
    boxShadow: '0 8px 16px rgba(79, 70, 229, 0.25)',
  },
  filterContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    background: 'rgba(255, 255, 255, 0.88)',
    padding: '1.25rem',
    borderRadius: '24px',
    border: '1px solid rgba(226, 232, 240, 0.9)',
    boxShadow: '0 10px 25px rgba(0, 0, 0, 0.05)',
  },
  searchWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
    width: '100%',
  },
  searchIcon: {
    position: 'absolute',
    left: '1rem',
  },
  searchInput: {
    width: '100%',
    padding: '0.8rem 1rem 0.8rem 2.75rem',
    background: '#f8fafc',
    border: '1px solid #cbd5e1',
    borderRadius: '14px',
    fontSize: '0.95rem',
    color: '#0f172a',
    outline: 'none',
  },
  filterChipsRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
  },
  filterChip: {
    padding: '0.5rem 1rem',
    background: '#f1f5f9',
    border: '1px solid #e2e8f0',
    borderRadius: '16px',
    color: '#475569',
    fontWeight: '700',
    fontSize: '0.85rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  filterChipActive: {
    background: '#4f46e5',
    color: '#ffffff',
    borderColor: '#4f46e5',
  },
  cardPanel: {
    background: 'rgba(255, 255, 255, 0.94)',
    backdropFilter: 'blur(24px)',
    borderRadius: '28px',
    padding: '2rem',
    border: '1px solid rgba(226, 232, 240, 0.9)',
    boxShadow: '0 25px 50px -15px rgba(15, 23, 42, 0.08)',
  },
  panelHeader: {
    marginBottom: '1.5rem',
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: '1rem',
  },
  panelTitle: {
    fontFamily: "'Outfit', sans-serif",
    fontSize: '1.4rem',
    fontWeight: '700',
    color: '#0f172a',
  },
  panelSubtitle: {
    color: '#64748b',
    fontSize: '0.875rem',
    marginTop: '0.25rem',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  fieldGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.45rem',
  },
  label: {
    fontSize: '0.88rem',
    fontWeight: '700',
    color: '#1e293b',
  },
  required: {
    color: '#e11d48',
    marginLeft: '0.2rem',
  },
  optional: {
    color: '#64748b',
    fontWeight: '400',
    fontSize: '0.8rem',
  },
  input: {
    width: '100%',
    padding: '0.75rem 1rem',
    background: '#f8fafc',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    color: '#0f172a',
    fontSize: '0.95rem',
    outline: 'none',
  },
  select: {
    width: '100%',
    padding: '0.75rem 1rem',
    background: '#f8fafc',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    color: '#0f172a',
    fontSize: '0.95rem',
    outline: 'none',
    cursor: 'pointer',
  },
  selectOption: {
    background: '#ffffff',
    color: '#0f172a',
  },
  radioGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  radioCard: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.85rem',
    padding: '0.85rem 1rem',
    background: '#f8fafc',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  radioCardAvailableActive: {
    background: 'rgba(16, 185, 129, 0.08)',
    borderColor: 'rgba(16, 185, 129, 0.4)',
    boxShadow: '0 0 12px rgba(16, 185, 129, 0.15)',
  },
  radioCardAdoptedActive: {
    background: 'rgba(244, 63, 94, 0.08)',
    borderColor: 'rgba(244, 63, 94, 0.4)',
    boxShadow: '0 0 12px rgba(244, 63, 94, 0.15)',
  },
  hiddenRadio: {
    display: 'none',
  },
  radioIndicatorGreen: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    background: '#10b981',
  },
  radioIndicatorRed: {
    width: '14px',
    height: '14px',
    borderRadius: '50%',
    background: '#f43f5e',
  },
  radioTitle: {
    fontWeight: '700',
    fontSize: '0.9rem',
    color: '#0f172a',
  },
  radioDesc: {
    fontSize: '0.78rem',
    color: '#64748b',
  },
  inputWithIconWrapper: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  inputIcon: {
    position: 'absolute',
    left: '0.9rem',
    color: '#4f46e5',
    pointerEvents: 'none',
  },
  presetPickersRow: {
    marginTop: '0.5rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  presetPickerTitle: {
    fontSize: '0.75rem',
    color: '#4f46e5',
    fontWeight: '700',
  },
  presetButtonsFlex: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.4rem',
  },
  presetChipBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.3rem',
    padding: '0.38rem 0.7rem',
    background: '#f1f5f9',
    border: '1px solid #cbd5e1',
    borderRadius: '16px',
    color: '#1e293b',
    fontSize: '0.76rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  textarea: {
    width: '100%',
    padding: '0.75rem 1rem',
    background: '#f8fafc',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    color: '#0f172a',
    fontSize: '0.95rem',
    outline: 'none',
    resize: 'vertical',
  },
  buttonRow: {
    display: 'flex',
    gap: '1rem',
    marginTop: '0.75rem',
  },
  submitBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.85rem 1.5rem',
    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    color: '#ffffff',
    fontWeight: '700',
    fontSize: '0.95rem',
    borderRadius: '14px',
    border: 'none',
    cursor: 'pointer',
    boxShadow: '0 10px 25px -5px rgba(79, 70, 229, 0.35)',
    transition: 'all 0.2s ease',
  },

  clickablePetTitle: {
    fontSize: '1.35rem',
    fontWeight: '800',
    color: '#4f46e5',
    cursor: 'pointer',
    transition: 'color 0.2s ease',
    textDecoration: 'underline',
    textDecorationColor: 'transparent',
  },

  galleryCardBody: {
    padding: '1.25rem',
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    flex: 1,
  },
  galleryCardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  galleryCardTag: {
    fontSize: '0.75rem',
    color: '#64748b',
    background: '#f1f5f9',
    padding: '0.2rem 0.5rem',
    borderRadius: '6px',
    fontWeight: '700',
    fontFamily: 'monospace',
  },
  galleryCategoryBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    alignSelf: 'flex-start',
    padding: '0.25rem 0.65rem',
    background: 'rgba(79, 70, 229, 0.08)',
    color: '#4338ca',
    borderRadius: '12px',
    fontSize: '0.78rem',
    fontWeight: '700',
  },
  galleryCardDesc: {
    color: '#475569',
    fontSize: '0.88rem',
    lineHeight: '1.45',
    flex: 1,
  },
  galleryCardFooter: {
    marginTop: '0.5rem',
  },
  galleryDetailsBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.4rem',
    padding: '0.65rem',
    background: '#f1f5f9',
    color: '#4338ca',
    border: '1px solid #cbd5e1',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '0.82rem',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  statusBadgeOverlay: {
    position: 'absolute',
    top: '0.75rem',
    right: '0.75rem',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.35rem 0.75rem',
    borderRadius: '20px',
    fontSize: '0.78rem',
    fontWeight: '700',
    backdropFilter: 'blur(8px)',
  },
  statusBadgeGreen: {
    background: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid rgba(16, 185, 129, 0.35)',
    color: '#047857',
  },
  statusBadgeRed: {
    background: 'rgba(255, 255, 255, 0.95)',
    border: '1px solid rgba(244, 63, 94, 0.35)',
    color: '#be123c',
  },
  statusDot: {
    width: '7px',
    height: '7px',
    borderRadius: '50%',
    display: 'inline-block',
  },

  matchIntro: {
    textAlign: 'center',
    marginBottom: '1.5rem',
  },
  swipeBtnCircle: {
    width: '60px',
    height: '60px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    boxShadow: '0 8px 20px rgba(0,0,0,0.06)',
  },
  toastMatch: {
    background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
    color: '#ffffff',
    padding: '0.75rem 1.5rem',
    borderRadius: '20px',
    fontWeight: '700',
    fontSize: '0.95rem',
    marginBottom: '1rem',
    boxShadow: '0 10px 25px rgba(16, 185, 129, 0.35)',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    animation: 'fadeInUp 0.3s ease',
  },
  emptyStateCard: {
    background: 'rgba(255, 255, 255, 0.9)',
    border: '1px solid rgba(226, 232, 240, 0.9)',
    borderRadius: '24px',
    padding: '3rem 2rem',
    textAlign: 'center',
    maxWidth: '420px',
    width: '100%',
    margin: '2rem auto',
    boxShadow: '0 15px 30px rgba(0,0,0,0.04)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '0.75rem',
  },
  restartBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.4rem',
    padding: '0.65rem 1.25rem',
    background: '#4f46e5',
    color: '#ffffff',
    border: 'none',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '0.88rem',
    cursor: 'pointer',
    marginTop: '0.5rem',
    transition: 'all 0.2s ease',
  },
  tagIdBadge: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.35rem',
    padding: '0.35rem 0.75rem',
    background: '#f1f5f9',
    border: '1px solid #cbd5e1',
    borderRadius: '10px',
    color: '#4f46e5',
    fontSize: '0.85rem',
    fontFamily: 'monospace',
    fontWeight: '700',
  },

  /* BOARDING STYLES */
  boardingBanner: {
    display: 'flex',
    alignItems: 'center',
    gap: '1.25rem',
    padding: '1.5rem 2rem',
    background: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '24px',
    border: '1px solid rgba(226, 232, 240, 0.9)',
    boxShadow: '0 15px 30px rgba(15, 23, 42, 0.05)',
  },
  boardingBannerIcon: {
    width: '56px',
    height: '56px',
    borderRadius: '18px',
    background: 'rgba(79, 70, 229, 0.1)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '1px solid rgba(79, 70, 229, 0.2)',
  },
  offerSitBtn: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.4rem',
    padding: '0.75rem',
    background: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '14px',
    fontWeight: '700',
    fontSize: '0.88rem',
    cursor: 'pointer',
    boxShadow: '0 8px 16px rgba(79, 70, 229, 0.2)',
    transition: 'all 0.2s ease',
  },

  refreshGpsBtn: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.3rem',
    padding: '0.3rem 0.6rem',
    background: '#ffffff',
    border: '1px solid #c7d2fe',
    borderRadius: '10px',
    color: '#4338ca',
    fontSize: '0.75rem',
    fontWeight: '700',
    cursor: 'pointer',
  },
  liveGpsChip: {
    background: '#ffffff',
    padding: '0.5rem 0.75rem',
    borderRadius: '10px',
    border: '1px solid #c7d2fe',
    fontSize: '0.8rem',
    color: '#3730a3',
    fontWeight: '600',
    fontFamily: 'monospace',
  },
  modalMatchBtn: {
    flex: 2,
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    padding: '0.85rem',
    background: 'linear-gradient(135deg, #ec4899 0%, #be123c 100%)',
    color: '#ffffff',
    border: 'none',
    borderRadius: '14px',
    fontWeight: '700',
    fontSize: '0.95rem',
    cursor: 'pointer',
    boxShadow: '0 10px 20px rgba(236, 72, 153, 0.3)',
  },
  modalCloseFooterBtn: {
    flex: 1,
    padding: '0.85rem',
    background: '#f1f5f9',
    color: '#475569',
    border: '1px solid #cbd5e1',
    borderRadius: '14px',
    fontWeight: '700',
    fontSize: '0.95rem',
    cursor: 'pointer',
  },
  footer: {
    textAlign: 'center',
    color: '#64748b',
    fontSize: '0.85rem',
    padding: '1.5rem 1rem',
  },
};
