//Imágenes Artistas
import VanGogh from '../imgs/starry-night/artist.jpg'
import Vermeer from '../imgs/girl-with-pearl-earring/artist.jpg'
import Picasso from '../imgs/guernica/artist.jpg'
import Gentileschi from '../imgs/penitent-magdalene/artist.jpg'
import Rembrandt from '../imgs/the-storm-on-the-sea-of-galilee/artist.jpg'
import Hokusai from '../imgs/the-great-wave-off-kanagawa/artist.jpg'
import Rosseau from '../imgs/the-sleeping-gypsy/artist.jpg'
import DaVinci from '../imgs/lady-with-an-ermine/artist.jpg'
import Cezzane from '../imgs/the-basket-of-apples/artist.jpg'
import VanEyck from '../imgs/arnolfini-portrait/artist.jpg'
import Fragonard from '../imgs/the-swing/artist.jpg'

//Imgágenes Arte
import StarryNight from '../imgs/starry-night/gallery.jpg'
import GirlWithPearlEarring from '../imgs/girl-with-pearl-earring/gallery.jpg'
import Guernica from '../imgs/guernica/gallery.jpg'
import PenitentMagdalena from '../imgs/penitent-magdalene/gallery.jpg'
import SeaOfGalilee from '../imgs/the-storm-on-the-sea-of-galilee/gallery.jpg'
import WaveofKanagawa from '../imgs/the-great-wave-off-kanagawa/gallery.jpg'
import VGSelfportrait from '../imgs/van-gogh-self-portrait/gallery.jpg'
import TheSleepingGypsy from '../imgs/the-sleeping-gypsy/gallery.jpg'
import LadyWithAnErmine from '../imgs/lady-with-an-ermine/gallery.jpg'
import TheNightCafe from '../imgs/the-night-cafe/gallery.jpg'
import Monalisa from '../imgs/mona-lisa/gallery.jpg'
import TheBasketofApples from '../imgs/the-basket-of-apples/gallery.jpg'
import BoyInRedVest from '../imgs/the-boy-in-the-red-vest/gallery.jpg'
import ArnolfiniPortrait from '../imgs/arnolfini-portrait/gallery.jpg'
import TheSwing from '../imgs/the-swing/gallery.jpg'



export const imagesAndInfo = [
        {id: 1,
        name: "Starry Night",
        url: StarryNight,
        artistname: "Vincent Van Gogh",
        artist: VanGogh,
        year: "1889",
        description: `Although The Starry Night was painted during 
        the day in Van Gogh's ground-floor studio, it would be 
        inaccurate to state that the picture was painted from memory. 
        The view has been identified as the one from his bedroom window,
        facing east, a view which Van Gogh painted variations of no fewer 
        than twenty-one times, including The Starry Night. "Through the iron-barred window,"
        he wrote to his brother, Theo, around 23 May 1889, "I can see an enclosed square of 
        wheat ... above which, in the morning, I watch the sun rise in all its glory."`,
        source: "https://es.wikipedia.org/wiki/La_noche_estrellada"
        },
        {id: 2,
        name: `The Storm on the Sea of Galilee`,
        url: SeaOfGalilee,
        artistname: "Rembrandt",
        artist: Rembrandt,
        year: "1633",
        description:`The painting, in vertical format, shows a close-up view of Christ's disciples 
        struggling frantically against the heavy storm to regain control of their fishing 
        boat. A huge wave beats the bow and rips the sail. One of the disciples is seen 
        vomiting over the side. Another one, looking directly out at the viewer, 
        is a self-portrait of the artist. Only Christ, depicted on the right, remains calm`,
        source: "https://es.wikipedia.org/wiki/La_tormenta_en_el_mar_de_Galilea"
        },
        {id: 3,
        name: "Lady with an Ermin",
        url: LadyWithAnErmine,
        artistname: "Leonardo da Vinci",
        artist: DaVinci,
        year: "1489",
        description:`The Lady with an Ermine (Italian: Dama con l'ermellino [ˈdaːma kon lermelˈliːno]; Polish: Dama 
        z gronostajem) is a portrait painting widely attributed to the Italian Renaissance artist Leonardo da Vinci. 
        Dated to c. 1489–1491, the work is painted in oils on a panel of walnut wood. Its subject is Cecilia Gallerani, 
        a mistress of Ludovico Sforza ("Il Moro"), Duke of Milan; Leonardo was painter to the Sforza court at the time of its execution. 
        It is one of only four surviving portraits of women painted by Leonardo, the others being Ginevra de' Benci, La Belle Ferronnière 
        and the Mona Lisa.`,
        source: "https://es.wikipedia.org/wiki/La_dama_del_armi%C3%B1o"
        },
        {id: 4,
        name: "The Boy in the Red Vest",
        url: BoyInRedVest,
        artistname: "Paul Cézzane",
        artist: Cezzane,
        year: "1889",
        description:`Cézanne painted four oil portraits of this Italian boy in the red vest, all in different poses, 
        which allowed him to study the relationship between the figure and space. The most famous of the four, and the 
        one commonly referred to by this title, is the one which depicts the boy in a melancholic seated pose with his 
        elbow on a table and his head cradled in his hand. It is currently held in Zürich, Switzerland. The other three portraits, 
        of different poses, are in museums in the US `,
        source: "https://en.wikipedia.org/wiki/The_Boy_in_the_Red_Vest"
        },
        {id: 5,
        name: "Girl with a Pearl Earring",
        url: GirlWithPearlEarring,
        artistname: "Johannes Vermeer",
        artist: Vermeer,
        year: "1665",
        description:`The painting is a tronie, the Dutch 17th-century description of a 'head' 
        that was not meant to be a portrait. It depicts a European girl wearing an exotic dress, 
        an oriental turban, and what was thought to be a very large pearl as an earring. In 2014, 
        Dutch astrophysicist Vincent Icke raised doubts about the material of the earring and argued 
        that it looks more like polished tin than pearl on the grounds of the specular reflection, 
        the pear shape and the large size of the earring.`,
        source: "https://en.wikipedia.org/wiki/Girl_with_a_Pearl_Earring"
        },
        {id: 6,
        name: "The Great Wave off Kanagawa",
        url: WaveofKanagawa,
        artistname: "Hokusai",
        artist: Hokusai,
        year: "1831",
        description:`The Great Wave off Kanagawa (Japanese: 神奈川沖浪裏, Hepburn: Kanagawa-oki Nami Ura, lit. "Under the Wave off Kanagawa"), 
        also known as The Great Wave or simply The Wave, is a woodblock print by the Japanese ukiyo-e artist Hokusai. 
        It was published sometime between 1829 and 1833 in the late Edo period as the first print in Hokusai's series 
        Thirty-six Views of Mount Fuji. The image depicts an enormous wave threatening three boats off the coast in the 
        Sagami Bay (Kanagawa Prefecture) while Mount Fuji rises in the background.`,
        source: "https://en.wikipedia.org/wiki/The_Great_Wave_off_Kanagawa"
        },
        {id: 7,
        name: "The Night Café",
        url: TheNightCafe,
        artistname: "Vincent Van Gogh",
        artist: VanGogh,
        year: "1888",
        description:`The Night Café (French: Le Café de nuit) is an oil painting created by Dutch artist Vincent van Gogh in September 1888 in Arles. 
        It's title is inscribed lower right beneath the signature. The painting is owned by Yale University and is currently held at the Yale University 
        Art Gallery in New Haven, Connecticut. The interior depicted is the Café de la Gare, 30 Place Lamartine, run by Joseph-Michel Ginoux and his wife Marie, 
        who in November 1888 posed for Van Gogh's and Gauguin's Arlésienne; a bit later, Joseph Ginoux evidently posed for both artists, too.`,
        source: "https://en.wikipedia.org/wiki/The_Night_Caf%C3%A91"
        },
        {id: 8,
        name: "Arnolfini Portrait",
        url: ArnolfiniPortrait,
        artistname: "Jan van Eyck",
        artist: VanEyck,
        year: "1434",
        description:`It is considered one of the most original and complex paintings in Western art, because of its beauty, 
        complex iconography, geometric orthogonal perspective, and expansion of the picture space with the use of a mirror. 
        According to Ernst Gombrich "in its own way it was as new and revolutionary as Donatello's or Masaccio's work in Italy. 
        A simple corner of the real world had suddenly been fixed on to a panel as if by magic ... For the first time in history 
        the artist became the perfect eye-witness in the truest sense of the term".`,
        source: "https://en.wikipedia.org/wiki/Arnolfini_Portrait"
        },
         {id: 9,
        name: "Guernica",
        url: Guernica,
        artistname: "Pablo Picasso",
        artist: Picasso,
        year: "1937",
        description:`The scene occurs within a room where, on the left, a wide-eyed bull stands over 
        a grieving woman holding a dead child in her arms. In the center of the room a horse falls in 
        agony with a large gaping hole in its side, as if it had just been run through by a spear or javelin. 
        The horse appears to be wearing chain mail armor, decorated with vertical tally marks arranged in rows. 
        A dead and dismembered soldier lies under the horse. The hand of his severed right arm grasps a shattered sword,
        from which a flower grows.`,
        source: "https://es.wikipedia.org/wiki/Guernica_(cuadro)"
        },
        {id: 10,
        name: "Van Gogh self-portrait",
        url: VGSelfportrait,
        artistname: "Vincent Van Gogh",
        artist: VanGogh,
        year: "1889",
        description:`This self-portrait was one of about 32 produced over a 10-year period, 
        and these were an important part of his work as a painter; he painted himself because 
        he often lacked the money to pay for models. He took the painting with him to Auvers-sur-Oise, 
        near Paris, where he showed it to Dr. Paul Gachet, who thought it was "absolutely fanatical". 
        Art historians are divided as to whether this painting or Self-portrait without beard is Van Gogh's 
        final self-portrait. The art historians Ingo F. Walther and Jan Hulsker consider this to be the last.`,
        source: "https://es.wikipedia.org/wiki/Autorretrato_(Van_Gogh;_1889)"
        },
        {id: 11,
        name: "Mona Lisa",
        url: Monalisa,
        artistname: "Leonardo da Vinci",
        artist: DaVinci,
        year: "1503",
        description:`The Mona Lisa (/ˌmoʊnə 'li:sə/; italian: La Gioconda [la dʒo'konda] or Monna Lisa ['mɔnna 'li:za]) is a half-length portrait painting 
        by Italian artist Leonardo da Vinci. Considered an archetypal masterpiece of the Italian Renaissance, it has been described as "the best known, the most visited, 
        the most written about, the most sung about, the most parodied work of art in the world". The painting's novel qualities include the subject's enigmatic expression, 
        the monumentality of the composition, the subtle modelling of forms, and the atmospheric illusionism.`,
        source: "https://en.wikipedia.org/wiki/Mona_Lisa"
        },
        {id: 12,
        name: "Penitent Magdalena",
        url: PenitentMagdalena,
        artistname: "Artemisa Gentileschi",
        artist: Gentileschi,
        year: "1625",
        description:`Penitent Magdalene is a painting by the Italian artist Artemisia Gentileschi. It hangs in Seville Cathedral. 
        It has probably been in the cathedral since the late 17th century. The painting's first home was the collection of Fernando Enriquez 
        Afan de Ribera, from 1626 to 1637. She returned to the subject later in the 1620s in Mary Magdalene as Melancholy.`,
        source: "https://en-wikipedia-org.translate.goog/wiki/Penitent_Magdalene_(Artemisia_Gentileschi)?_x_tr_sl=en&_x_tr_tl=es&_x_tr_hl=es&_x_tr_pto=tc"
        },
        {id: 13,
        name: "The Sleeping Gypsy",
        url: TheSleepingGypsy,
        artistname: "Henri Rosseau",
        artist: Rosseau,
        year: "1897",
        description:`The Sleeping Gypsy (French: La Bohémienne endormie) is an 1897 oil painting by French Naïve artist Henri Rousseau 
        (1844-1910). It is a fantastical depiction of a lion musing over a sleeping woman on a moonlit night. Rousseau first exhibited  
        the painting at the 13th Salon des Indépendants, and tried unsuccessfully to sell it to the mayor of his hometown, Laval. Instead, 
        it entered the private collection of a Parisian charcoal merchant where it remained until 1924, when it was discovered by the art
        critic Louis Vauxcelles.`,
        source: "https://es.wikipedia.org/wiki/La_gitana_dormida"
        },
        {id: 14,
        name: "The Basket of Apples",
        url: TheBasketofApples,
        artistname: "Paul Cézzane",
        artist: Cezzane,
        year: "1893",
        description:`The Basket of Apples (French: Le panier de pommes) is a still life oil painting by French artist Paul Cézanne, which he created c. 1893. 
        The painting is particularly remarkable for its creative composition, which rejected realistic representation in favour of distorting objects to create multiple 
        perspectives. This approach eventually influenced other art movements, including Fauvism and Cubism. It belongs to the Helen Birch Bartlett Memorial Collection of 
        the Art Institute of Chicago.`,
        source: "https://en.wikipedia.org/wiki/The_Basket_of_Apples"
        },
        {id: 15,
        name: "The Swing",
        url: TheSwing,
        artistname: "Jean-Honoré Fragonard",
        artist: Fragonard,
        year: "1767",
        description:`The painting depicts an elegant young woman on a swing. A smiling young man, hiding in the bushes on the left, 
        watches her from a vantage point that allows him to see up into her billowing dress, where his arm is pointed with hat in hand. 
        A smiling older man, who is nearly hidden in the shadows on the right, propels the swing with a pair of ropes. The older man appears 
        to be unaware of the young man. As the young lady swings high, she throws her left leg up, allowing her dainty shoe to fly through 
        the air.`,
        source: "https://es.wikipedia.org/wiki/El_columpio_(Fragonard)"
        },

    ]
