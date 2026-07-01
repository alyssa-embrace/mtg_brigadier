"use client";

import Card from "./card";

export default function Home() {
  return (
    <div className="w-full bg-zinc-50 font-sans text-lg dark:bg-black">
      <section className="bg-white py-8 antialiased dark:bg-gray-900 md:py-16">
        <div className="mx-auto max-w-screen-xl px-4 2xl:px-0">
          <div className="mx-auto max-w-5xl">
            <div className="my-8 xl:mb-16 xl:mt-12">
              <img className="w-full dark:hidden" src="https://placehold.co/600x400" alt="" />
              <img className="hidden w-full dark:block" src="https://placehold.co/600x400" alt="" />
            </div>
            <div className="mx-auto max-w-2xl space-y-6">
              <p className="text-base font-semibold text-gray-900 dark:text-white">Welcome to Brigadier</p>
              <p>Brigadier is a Magic the Gathering format that is heavily based on Commander; however, unlike Commander, it's designed for fast games with a low barrier to entry. Every Brigadier rule is a modification on an existing Commander rule, making it quick and easy to learn. Check out the Brigadier specific rules below, and then jump in and try it out!</p>
              <p>You have 30 life.</p>
              <p>Your deck must be exactly 40 cards, including the Commander</p>
              <p>The Commander Tax increases by 1 instead of 2</p>
              <p>You may have a sideboard of up to five cards</p>
              <p>There is a separate Brigadier Banlist for the format maintained independently by the Brigadier Committee. See our banlist below.</p>

              <p className="text-base font-semibold text-gray-900 dark:text-white">Brigadier Banlist</p>
              <ul className="list-outside list-disc space-y-4 pl-4 text-base font-normal text-gray-500 dark:text-gray-400">
                <p>All cards with the Card Type "Conspiracy"</p>
                <p>All cards that reference "playing for ante"</p>
                <p>All cards deemed racially or culturally insensitive</p>

                

                <Card cardname="Ancestral Recall" 
                imgurl="https://cards.scryfall.io/display/front/2/3/2398892d-28e9-4009-81ec-0d544af79d2b.webp?1782751475">
                </Card>
                
                <Card cardname="Ancient Tomb"
                imgurl="https://cards.scryfall.io/display/front/b/d/bd3d4b4b-cf31-4f89-8140-9650edb03c7b.webp?1782746952"></Card>

                <Card cardname="Archive Trap" 
                imgurl="https://cards.scryfall.io/display/front/6/7/67bb2ca9-32b8-442d-b6a0-d624a87f5af8.webp?1782715670">
                </Card>

                <Card cardname="Balance" 
                imgurl="https://cards.scryfall.io/display/front/c/e/ce648aa3-098b-4af0-a433-fd290bc85904.webp?1782749955">
                </Card>

                <Card cardname="Bazaar of Baghdad" 
                imgurl="https://cards.scryfall.io/display/front/c/8/c88acaa8-ad4d-4321-a6f6-9361916e5b5e.webp?1782751352">
                </Card>

                <Card cardname="Black Lotus" 
                imgurl="https://cards.scryfall.io/display/front/b/d/bd8fa327-dd41-4737-8f19-2cf5eb1f7cdd.webp?1782751474">
                </Card>

                <Card cardname="Bruvac the Grandiloquent" 
                imgurl="https://cards.scryfall.io/display/front/2/c/2ce2d73f-3f64-44db-a2bc-a8f4a37dc487.webp?1782731191"
                commanderOnly={true}
                >
                </Card>

                <Card cardname="Cavern of Souls" 
                imgurl="https://cards.scryfall.io/display/front/3/a/3aad15a2-8a1b-4460-9b06-e85863081878.webp?1782694396">                
                </Card>

                <Card cardname="Channel" 
                imgurl="https://cards.scryfall.io/display/front/c/e/ce54c7c1-3401-4414-8da0-5846cb0ae1b4.webp?1782748410">                
                </Card>

                <Card cardname="Chaos Orb" 
                imgurl="https://cards.scryfall.io/display/front/7/a/7a601041-926f-40fd-8106-39099b87806f.webp?1782722639">                
                </Card>

                <Card cardname="Chrome Mox" 
                imgurl="https://cards.scryfall.io/display/front/f/3/f340cbf7-5bbe-45b9-a4bf-d1caa500ff93.webp?1782743879">                
                </Card>

                <Card cardname="Deadly Rollick" 
                imgurl="https://cards.scryfall.io/display/front/0/e/0e13f735-54fa-42b6-aea4-ced33811d7d4.webp?1782733207">                
                </Card>

                <Card cardname="Deflecting Swat" 
                imgurl="https://cards.scryfall.io/display/front/b/4/b4b36435-55b3-4615-8812-af41d4fc64d9.webp?1782733160">                
                </Card>

                <Card cardname="Demonic Tutor" 
                imgurl="https://cards.scryfall.io/display/front/a/2/a24b4cb6-cebb-428b-8654-74347a6a8d63.webp?1782733205">                
                </Card>

                <Card cardname="Derevi, Empyrial Tactician" 
                imgurl="https://cards.scryfall.io/display/front/3/a/3a1d0dad-18a8-489e-ac11-08f64b72fda4.webp?1782710899"
                commanderOnly={true}>                
                </Card>

                <Card cardname="Edgar Markov" 
                imgurl="https://cards.scryfall.io/display/front/a/5/a577ba08-0aa8-45be-aa83-d5078770127c.webp?1782726695"
                commanderOnly={true}>                
                </Card>

                <Card cardname="Edric, Spymaster of Trest" 
                imgurl="https://cards.scryfall.io/display/front/2/2/22d6a4c9-4bdd-4e70-8481-95260e6aa7ab.webp?1782692267"
                commanderOnly={true}>                
                </Card>

                <Card cardname="Emrakul, the Aeons Torn" 
                imgurl="https://cards.scryfall.io/display/front/2/4/249db4d4-2542-47ee-a216-e13ffbc2319c.webp?1782737969">                
                </Card>

                <Card cardname="Entomb" 
                imgurl="https://cards.scryfall.io/display/front/3/c/3caa9c55-5e3b-436b-84a9-b7ccebf63799.webp?1782735264">                
                </Card>

                <Card cardname="Falling Star" 
                imgurl="https://cards.scryfall.io/display/front/f/2/f2b9983e-20d4-4d12-9e2c-ec6d9a345787.webp?1782722318">                
                </Card>

                <Card cardname="Fastbond" 
                imgurl="https://cards.scryfall.io/display/front/d/a/daf43523-558c-4701-9fa3-5d1ceb82a006.webp?1782751388">                
                </Card>

                <Card cardname="Fierce Guardianship" 
                imgurl="https://cards.scryfall.io/display/front/f/7/f7f3dd95-bd14-4e0f-a388-444f9cf1b0dc.webp?1782733245">                
                </Card>

                <Card cardname="Flash" 
                imgurl="https://cards.scryfall.io/display/front/d/3/d31459c2-9656-4e9a-bb72-71a910e8570b.webp?1782747980">                
                </Card>

                <Card cardname="Gaea's Cradle" 
                imgurl="https://cards.scryfall.io/display/front/2/5/25b0b816-0583-44aa-9dc5-f3ff48993a51.webp?1782720620">                
                </Card>

                <Card cardname="Gitaxian Probe" 
                imgurl="https://cards.scryfall.io/display/front/9/9/995486ce-58bb-4753-a812-0ca73ef1a235.webp?1782715178">                
                </Card>

                <Card cardname="Griselbrand" 
                imgurl="https://cards.scryfall.io/display/front/4/0/4069e510-f3f3-4668-9f13-3546fa9bc7c3.webp?1782726798">                
                </Card>

                <Card cardname="Hermit Druid" 
                imgurl="https://cards.scryfall.io/display/front/3/9/39c66895-9c2d-49db-8261-e300a69b6cd5.webp?1782726724">                
                </Card>

                <Card cardname="Imperial Seal" 
                imgurl="https://cards.scryfall.io/display/front/e/7/e71a6bd3-7478-4c3a-8ae0-98352ce28492.webp?1782737914">                
                </Card>

                <Card cardname="Jeska, Thrice Reborn" 
                imgurl="https://cards.scryfall.io/display/front/4/8/48caf4c4-745c-4072-bf3d-1a3fa7c3bc9c.webp?1782705980"
                commanderOnly={true}>                
                </Card>

                <Card cardname="Jeweled Lotus" 
                imgurl="https://cards.scryfall.io/display/front/d/7/d7183700-6941-4a3d-a581-4f33bea795e9.webp?1782733036">                
                </Card>

                <Card cardname="Karakas" 
                imgurl="https://cards.scryfall.io/display/front/e/5/e52214e1-404a-405a-b08e-20e13c087338.webp?1782746947">                
                </Card>

                <Card cardname="Library of Alexandria" 
                imgurl="https://cards.scryfall.io/display/front/e/5/e5145f31-a4ac-44ef-8f85-e4d95f2c9ff5.webp?1782751348">                
                </Card>

                <Card cardname="Lutri, the Spellchaser" 
                imgurl="https://cards.scryfall.io/display/front/f/b/fb1189c9-7842-466e-8238-1e02677d8494.webp?1782707103">                
                </Card>

                <Card cardname="Mana Crypt" 
                imgurl="https://cards.scryfall.io/display/front/4/d/4d960186-4559-4af0-bd22-63baa15f8939.webp?1782743860">                
                </Card>

                <Card cardname="Mana Drain" 
                imgurl="https://cards.scryfall.io/display/front/3/c/3c429c40-2389-41e5-8681-4bb274e25eba.webp?1782737929">                
                </Card>

                <Card cardname="Mana Vault" 
                imgurl="https://cards.scryfall.io/display/front/c/1/c1a31d52-a407-4ded-bfca-cc812f11afa0.webp?1782737761">                
                </Card>

                <Card cardname="Mishra's Workshop" 
                imgurl="https://cards.scryfall.io/display/front/a/a/aac0c8df-f01d-4178-8d66-ee603f814d24.webp?1782751347">                
                </Card>

                <Card cardname="Minsc & Boo, Timeless Heroes" 
                imgurl="https://cards.scryfall.io/display/front/9/2/928036c9-11b8-493e-b9f2-8fbd3487cd19.webp?1782701173"
                commanderOnly={true}>                
                </Card>

                <Card cardname="Mox Diamond" 
                imgurl="https://cards.scryfall.io/display/front/b/f/bf9fecfd-d122-422f-bd0a-5bf69b434dfe.webp?1782750660">                
                </Card>

                <Card cardname="Mox Emerald" 
                imgurl="https://cards.scryfall.io/display/front/a/c/aced2c55-7543-4076-bcdd-36c4d649b8ae.webp?1782751474">                
                </Card>

                <Card cardname="Mox Jet" 
                imgurl="https://cards.scryfall.io/display/front/5/f/5f6927e1-c580-483a-8e2a-6e2deb74800e.webp?1782751474">                
                </Card>

                <Card cardname="Mox Opal" 
                imgurl="https://cards.scryfall.io/display/front/5/6/56001a36-126b-4c08-af98-a6cc4d84210e.webp?1782743853">                
                </Card>

                <Card cardname="Mox Pearl" 
                imgurl="https://cards.scryfall.io/display/front/e/d/ed0216a0-c5c9-4a99-b869-53e4d0256326.webp?1782751473">                
                </Card>

                <Card cardname="Mox Ruby" 
                imgurl="https://cards.scryfall.io/display/front/4/5/45fd6e91-df76-497f-b642-33dc3d5f6a5a.webp?1782751473">                
                </Card>

                <Card cardname="Mox Sapphire" 
                imgurl="https://cards.scryfall.io/display/front/e/a/ea1feac0-d3a7-45eb-9719-1cdaf51ea0b6.webp?1782751472">                
                </Card>

                <Card cardname="Natural Order" 
                imgurl="https://cards.scryfall.io/display/front/b/f/bfe3329c-7faa-4925-b9d2-075a1ab27e80.webp?1782749842">                
                </Card>

                <Card cardname="Necropotence" 
                imgurl="https://cards.scryfall.io/display/front/c/8/c89c6895-b0f8-444a-9c89-c6b4fd027b3e.webp?1782748432">                
                </Card>

                <Card cardname="Oath of Druids" 
                imgurl="https://cards.scryfall.io/display/front/9/d/9dad6b50-c415-4c55-8eac-bbc9d656c2fc.webp?1782711401">                
                </Card>

                <Card cardname="Oko, Thief of Crowns" 
                imgurl="https://cards.scryfall.io/display/front/3/4/3462a3d0-5552-49fa-9eb7-100960c55891.webp?1782707803">                
                </Card>

                <Card cardname="Omnath, Locus of Creation" 
                imgurl="https://cards.scryfall.io/display/front/4/e/4e4fb50c-a81f-44d3-93c5-fa9a0b37f617.webp?1782706210"
                commanderOnly={true}>                
                </Card>

                <Card cardname="Ragavan, Nimble Pilferer" 
                imgurl="https://cards.scryfall.io/display/front/a/9/a9738cda-adb1-47fb-9f4c-ecd930228c4d.webp?1782704654">                
                </Card>

                <Card cardname="Sol Ring" 
                imgurl="https://cards.scryfall.io/display/front/9/1/91fdb56b-54d5-4272-8319-505ff987fe9b.webp?1782682494">                
                </Card>

                <Card cardname="Strip Mine" 
                imgurl="https://cards.scryfall.io/display/front/f/5/f57fd4c9-0004-4f71-a30f-2720943f57ca.webp?1782751342">                
                </Card>

                <Card cardname="Thassa's Oracle" 
                imgurl="https://cards.scryfall.io/display/front/7/2/726e8b29-13e9-4138-b6a9-d2a0d8188d1c.webp?1782707616">                
                </Card>

                <Card cardname="The Tabernacle at Pendrell Vale" 
                imgurl="https://cards.scryfall.io/display/front/c/d/cd3f7f4e-cb25-4121-96a0-a4dc530420b9.webp?1782753295">                
                </Card>

                <Card cardname="Time Vault" 
                imgurl="https://cards.scryfall.io/display/front/c/3/c367ffc1-8084-45a1-87d5-22183604d1cb.webp?1782751355">                
                </Card>

                <Card cardname="Time Walk" 
                imgurl="https://cards.scryfall.io/display/front/7/0/70901356-3266-4bd9-aacc-f06c27271de5.webp?1782751475">                
                </Card>

                <Card cardname="Timetwister" 
                imgurl="https://cards.scryfall.io/display/front/f/b/fbee1e10-0b8c-44ea-b0e5-44cdd0bfcd76.webp?1782751474">                
                </Card>

                <Card cardname="Tinker" 
                imgurl="https://cards.scryfall.io/display/front/7/d/7da23b15-dfb8-4267-9b33-d7a4c035c434.webp?1782720589">                
                </Card>

                <Card cardname="Tolarian Academy" 
                imgurl="https://cards.scryfall.io/display/front/f/d/fd99bce1-ce39-464b-8e61-2631eb3ed6f6.webp?1782751342">                
                </Card>

                <Card cardname="Treasure Cruise" 
                imgurl="https://cards.scryfall.io/display/front/4/2/42c45880-15c7-4259-8066-c04d031d8216.webp?1782683231">                
                </Card>

                <Card cardname="Underworld Breach" 
                imgurl="https://cards.scryfall.io/display/front/0/e/0e51d796-7279-4c06-87f0-37adbdaa41df.webp?1782707556">                
                </Card>

                <Card cardname="Urza, Lord High Artificer" 
                imgurl="https://cards.scryfall.io/display/front/7/b/7b7a348a-51f7-4dc5-8fe7-1c70fea5e050.webp?1782733217" 
                commanderOnly={true}>                
                </Card>

                <Card cardname="Vampiric Tutor" 
                imgurl="https://cards.scryfall.io/display/front/3/4/34a0203f-9cce-43a4-9cb7-8ce6647895cd.webp?1782735247">                
                </Card>

                <Card cardname="Yawgmoth's Will" 
                imgurl="https://cards.scryfall.io/display/front/3/3/337239c7-73c4-4e2d-9160-ed26927dea1d.webp?1782751414">                
                </Card>

                <Card cardname="Yuriko, the Tiger's Shadow" 
                imgurl="https://cards.scryfall.io/display/front/f/e/fe9be3e0-076c-4703-9750-2a6b0a178bc9.webp?1782733056"
                commanderOnly={true}>                
                </Card>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
