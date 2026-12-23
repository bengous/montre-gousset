import{n as e,t}from"./react.rjRWtcm9.js";var n=t(),r={out:[-3.893,-3.918,-3.945,-3.972,-4,-4.029,-4.059,-4.087,-3.868,-3.531,-3.195,-2.863,-2.533,-2.207,-1.883,-1.562,-1.243,-.928,-.616,-.306,0,.303,.604,.901,1.196,1.487,1.775,2.13,2.595,3.045,3.481,3.904,4.316,4.717,5.108,5.49,5.863,7.989,8.01,8.032,8.055],back:[8.055,8.032,8.01,7.989,7.969,7.949,7.93,7.913,8.056,8.277,8.502,8.733,8.969,9.211,9.459,9.713,9.974,10.241,10.516,10.799,11.09,11.389,11.698,12.017,12.346,12.686,13.038,13.404,13.784,14.294,14.862,15.407,15.93,16.435,16.921,17.392,17.847,20.028,20.055,20.082,20.107]},i=[{name:`platine`,label:`Platine`,group:`platine`,step:1,position:[0,0,0],axis:[0,0,-1]},{name:`rubis_centre_bas`,label:`Rubis de centre, platine`,group:`platine`,step:2,position:[0,0,-.74],axis:[0,0,-1]},{name:`rubis_moyenne_bas`,label:`Rubis de moyenne, platine`,group:`platine`,step:2,position:[3.2926,-5.1053,-.78],axis:[0,0,-1]},{name:`rubis_seconde_bas`,label:`Rubis de seconde, platine`,group:`platine`,step:2,position:[0,-9,-.78],axis:[0,0,-1]},{name:`rubis_echappement_bas`,label:`Rubis d’échappement, platine`,group:`platine`,step:2,position:[-3.0707,-12.1513,-.78],axis:[0,0,-1]},{name:`rubis_ancre_bas`,label:`Rubis d’ancre, platine`,group:`platine`,step:2,position:[-5.8203,-10.9459,-.78],axis:[0,0,-1]},{name:`amortisseur_bas`,label:`Bloc amortisseur, dessous`,group:`platine`,step:3,position:[-8.9342,-9.5807,-.3],axis:[0,0,-1]},{name:`rubis_balancier_bas`,label:`Rubis percé de balancier, dessous`,group:`platine`,step:3,position:[-8.9342,-9.5807,-.78],axis:[0,0,-1]},{name:`contre_pivot_bas`,label:`Contre-pivot, dessous`,group:`platine`,step:3,position:[-8.9342,-9.5807,-.6],axis:[0,0,-1]},{name:`ressort_amortisseur_bas`,label:`Ressort-lyre d’amortisseur, dessous`,group:`platine`,step:3,position:[-8.9342,-9.5807,-.525],axis:[0,0,-1]},{name:`roue_moyenne`,label:`Roue moyenne`,group:`rouage`,step:15,position:[3.2926,-5.1053,0],axis:[0,0,-1],gears:[{kind:`pinion`,teeth:10,meshesWith:`roue_centre`},{kind:`wheel`,teeth:75,meshesWith:`roue_seconde`}]},{name:`roue_centre`,label:`Roue de centre`,group:`rouage`,step:16,position:[0,0,0],axis:[0,0,-1],gears:[{kind:`pinion`,teeth:12,meshesWith:`tambour_barillet`},{kind:`wheel`,teeth:80,meshesWith:`roue_moyenne`}]},{name:`roue_echappement`,label:`Roue d’échappement`,group:`rouage`,step:14,position:[-3.0707,-12.1513,0],axis:[0,0,-1],gears:[{kind:`pinion`,teeth:8,meshesWith:`roue_seconde`},{kind:`wheel`,teeth:15,meshesWith:`ancre`}]},{name:`roue_seconde`,label:`Roue de seconde`,group:`rouage`,step:17,position:[0,-9,0],axis:[0,0,-1],gears:[{kind:`pinion`,teeth:10,meshesWith:`roue_moyenne`},{kind:`wheel`,teeth:80,meshesWith:`roue_echappement`}]},{name:`tambour_barillet`,label:`Tambour de barillet`,group:`rouage`,step:18,position:[-8.0109,3.2366,0],axis:[0,0,-1],gears:[{kind:`wheel`,teeth:96,meshesWith:`roue_centre`}]},{name:`ressort_moteur`,label:`Ressort de barillet`,group:`rouage`,step:18,position:[-8.0109,3.2366,0],axis:[0,0,-1]},{name:`couvercle_barillet`,label:`Couvercle de barillet`,group:`rouage`,step:18,position:[-8.0109,3.2366,0],axis:[0,0,-1]},{name:`arbre_barillet`,label:`Arbre de barillet`,group:`rouage`,step:18,position:[-8.0109,3.2366,0],axis:[0,0,-1]},{name:`pignon_remontoir`,label:`Pignon de remontoir`,group:`platine`,step:6,position:[0,14.4,-1.85],axis:[0,1,0],gears:[{kind:`pinion`,teeth:17,meshesWith:`roue_couronne`}]},{name:`pignon_coulant`,label:`Pignon coulant`,group:`platine`,step:7,position:[0,12.15,-1.85],axis:[0,1,0]},{name:`tige_remontoir`,label:`Tige de remontoir`,group:`boite`,step:46,position:[0,14.4,-1.85],axis:[0,1,0]},{name:`pont_barillet`,label:`Pont de barillet`,group:`ponts`,step:19,position:[-8.0109,3.2366,-2],axis:[0,0,-1]},{name:`pont_rouage`,label:`Pont de rouage`,group:`ponts`,step:21,position:[11,0,-2],axis:[0,0,-1]},{name:`chaton_centre`,label:`Chaton or de centre`,group:`ponts`,step:21,position:[0,0,-3.44],axis:[0,0,-1]},{name:`rubis_centre_haut`,label:`Rubis de centre, pont`,group:`ponts`,step:21,position:[0,0,-3.44],axis:[0,0,-1]},{name:`chaton_moyenne`,label:`Chaton or de moyenne`,group:`ponts`,step:21,position:[3.2926,-5.1053,-3.44],axis:[0,0,-1]},{name:`rubis_moyenne_haut`,label:`Rubis de moyenne, pont`,group:`ponts`,step:21,position:[3.2926,-5.1053,-3.44],axis:[0,0,-1]},{name:`chaton_seconde`,label:`Chaton or de seconde`,group:`ponts`,step:21,position:[0,-9,-3.44],axis:[0,0,-1]},{name:`rubis_seconde_haut`,label:`Rubis de seconde, pont`,group:`ponts`,step:21,position:[0,-9,-3.44],axis:[0,0,-1]},{name:`chaton_echappement`,label:`Chaton or d’échappement`,group:`ponts`,step:21,position:[-3.0707,-12.1513,-3.44],axis:[0,0,-1]},{name:`rubis_echappement_haut`,label:`Rubis d’échappement, pont`,group:`ponts`,step:21,position:[-3.0707,-12.1513,-3.44],axis:[0,0,-1]},{name:`vis_pont_barillet_1`,label:`Vis de pont de barillet 1`,group:`ponts`,step:20,position:[3.55,14.75,-3.9],axis:[0,0,-1]},{name:`vis_pont_barillet_2`,label:`Vis de pont de barillet 2`,group:`ponts`,step:20,position:[-5.7,14.95,-3.9],axis:[0,0,-1]},{name:`vis_pont_barillet_3`,label:`Vis de pont de barillet 3`,group:`ponts`,step:20,position:[-16.35,-.75,-3.9],axis:[0,0,-1]},{name:`vis_pont_rouage_1`,label:`Vis de pont de rouage 1`,group:`ponts`,step:22,position:[11.2,9.9,-3.9],axis:[0,0,-1]},{name:`vis_pont_rouage_2`,label:`Vis de pont de rouage 2`,group:`ponts`,step:22,position:[15,-4.6,-3.9],axis:[0,0,-1]},{name:`vis_pont_rouage_3`,label:`Vis de pont de rouage 3`,group:`ponts`,step:22,position:[6.9,-14.6,-3.9],axis:[0,0,-1]},{name:`bague_couronne`,label:`Bague de roue de couronne`,group:`ponts`,step:23,position:[0,9.5506,-3.9],axis:[0,0,-1]},{name:`roue_couronne`,label:`Roue de couronne`,group:`ponts`,step:24,position:[0,9.5506,0],axis:[0,0,-1],gears:[{kind:`wheel`,teeth:42,meshesWith:`rochet`}]},{name:`vis_couronne`,label:`Vis de roue de couronne`,group:`ponts`,step:25,position:[0,9.5506,-4.4],axis:[0,0,-1]},{name:`rochet`,label:`Rochet`,group:`ponts`,step:29,position:[-8.0109,3.2366,0],axis:[0,0,-1],gears:[{kind:`wheel`,teeth:60,meshesWith:`roue_couronne`}]},{name:`vis_rochet`,label:`Vis de rochet`,group:`ponts`,step:30,position:[-8.0109,3.2366,-4.4],axis:[0,0,-1]},{name:`cliquet`,label:`Cliquet`,group:`ponts`,step:27,position:[-12.2344,9.4947,0],axis:[0,0,-1]},{name:`vis_cliquet`,label:`Vis de cliquet`,group:`ponts`,step:28,position:[-12.2344,9.4947,-4.4],axis:[0,0,-1]},{name:`ressort_cliquet`,label:`Ressort de cliquet`,group:`ponts`,step:26,position:[-7.4445,11.3669,0],axis:[0,0,-1]},{name:`vis_ressort_cliquet`,label:`Vis de ressort de cliquet`,group:`ponts`,step:28,position:[-7.4445,11.3669,-4.3],axis:[0,0,-1]},{name:`ancre`,label:`Ancre`,group:`rouage`,step:31,position:[-5.8203,-10.9459,0],axis:[0,0,-1]},{name:`palette_entree`,label:`Palette d’entrée`,group:`rouage`,step:31,position:[-5.8203,-10.9459,0],axis:[0,0,-1],carriedBy:`ancre`},{name:`palette_sortie`,label:`Palette de sortie`,group:`rouage`,step:31,position:[-5.8203,-10.9459,0],axis:[0,0,-1],carriedBy:`ancre`},{name:`pont_ancre`,label:`Pont d’ancre`,group:`ponts`,step:32,position:[-5.8203,-10.9459,-1.85],axis:[0,0,-1]},{name:`rubis_ancre_haut`,label:`Rubis d’ancre, pont`,group:`ponts`,step:32,position:[-5.8203,-10.9459,-1.9],axis:[0,0,-1]},{name:`vis_pont_ancre_1`,label:`Vis de pont d’ancre 1`,group:`ponts`,step:33,position:[-5.1395,-8.0233,-2.3],axis:[0,0,-1]},{name:`vis_pont_ancre_2`,label:`Vis de pont d’ancre 2`,group:`ponts`,step:33,position:[-7.5085,-13.4268,-2.3],axis:[0,0,-1]},{name:`balancier`,label:`Balancier`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1]},{name:`vis_balancier_01`,label:`Vis de réglage de balancier 1`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_02`,label:`Vis de réglage de balancier 2`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_03`,label:`Vis de réglage de balancier 3`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_04`,label:`Vis de réglage de balancier 4`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_05`,label:`Vis de réglage de balancier 5`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_06`,label:`Vis de réglage de balancier 6`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_07`,label:`Vis de réglage de balancier 7`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_08`,label:`Vis de réglage de balancier 8`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_09`,label:`Vis de réglage de balancier 9`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`vis_balancier_10`,label:`Vis de réglage de balancier 10`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`plateau`,label:`Double plateau`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`ellipse`,label:`Cheville de plateau (ellipse)`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`virole`,label:`Virole`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`spiral`,label:`Spiral`,group:`balancier`,step:34,position:[-8.9342,-9.5807,0],axis:[0,0,-1],carriedBy:`balancier`},{name:`coq`,label:`Coq (pont de balancier)`,group:`coq`,step:34,position:[-14.9,-4.55,-2],axis:[0,0,-1]},{name:`vis_coq`,label:`Vis de coq`,group:`coq`,step:35,position:[-14.9,-4.55,-4.2],axis:[0,0,-1]},{name:`amortisseur_haut`,label:`Bloc amortisseur, dessus`,group:`coq`,step:34,position:[-8.9342,-9.5807,-3.64],axis:[0,0,-1]},{name:`rubis_balancier_haut`,label:`Rubis percé de balancier, dessus`,group:`coq`,step:34,position:[-8.9342,-9.5807,-3.71],axis:[0,0,-1]},{name:`contre_pivot_haut`,label:`Contre-pivot, dessus`,group:`coq`,step:34,position:[-8.9342,-9.5807,-3.96],axis:[0,0,-1]},{name:`ressort_amortisseur_haut`,label:`Ressort-lyre d’amortisseur, dessus`,group:`coq`,step:34,position:[-8.9342,-9.5807,-4.115],axis:[0,0,-1]},{name:`porte_piton`,label:`Porte-piton`,group:`coq`,step:34,position:[-8.9342,-9.5807,-4.2],axis:[0,0,-1]},{name:`piton`,label:`Piton`,group:`coq`,step:34,position:[-8.6771,-6.642,-3.5],axis:[0,0,-1]},{name:`raquette`,label:`Raquette`,group:`coq`,step:34,position:[-8.9342,-9.5807,-4.33],axis:[0,0,-1]},{name:`chaussee`,label:`Chaussée`,group:`rouage`,step:36,position:[0,0,0],axis:[0,0,-1],gears:[{kind:`pinion`,teeth:12,meshesWith:`roue_minuterie`}]},{name:`roue_minuterie`,label:`Roue de minuterie`,group:`rouage`,step:37,position:[-.987,3.4621,0],axis:[0,0,-1],gears:[{kind:`wheel`,teeth:36,meshesWith:`chaussee`},{kind:`pinion`,teeth:10,meshesWith:`roue_heures`}]},{name:`renvoi`,label:`Renvoi`,group:`platine`,step:11,position:[0,9.1,0],axis:[0,0,-1],gears:[{kind:`wheel`,teeth:16,meshesWith:`renvoi_intermediaire`}]},{name:`renvoi_intermediaire`,label:`Renvoi intermédiaire`,group:`platine`,step:11,position:[.9,6.8751,0],axis:[0,0,-1],gears:[{kind:`wheel`,teeth:16,meshesWith:`roue_minuterie`}]},{name:`tirette`,label:`Tirette`,group:`platine`,step:4,position:[-4.15,14.1,-.3],axis:[0,0,-1]},{name:`vis_tirette`,label:`Vis de tirette`,group:`platine`,step:5,position:[-4.15,14.1,0],axis:[0,0,-1]},{name:`bascule`,label:`Bascule de pignon coulant`,group:`platine`,step:9,position:[4.7,13.5,-.3],axis:[0,0,-1]},{name:`ressort_bascule`,label:`Ressort de bascule`,group:`platine`,step:10,position:[6.5,9,-.3],axis:[0,0,-1]},{name:`sautoir_tirette`,label:`Sautoir de tirette`,group:`platine`,step:12,position:[-4.5,8.5,-.05],axis:[0,0,-1]},{name:`vis_sautoir`,label:`Vis de sautoir`,group:`platine`,step:13,position:[-4.5,8.5,0],axis:[0,0,-1]},{name:`roue_heures`,label:`Roue des heures`,group:`rouage`,step:38,position:[0,0,0],axis:[0,0,-1],gears:[{kind:`wheel`,teeth:40,meshesWith:`roue_minuterie`}]},{name:`cadran`,label:`Cadran`,group:`cadran`,step:39,position:[0,0,0],axis:[0,0,-1]},{name:`vis_cadran_1`,label:`Vis de cadran 1`,group:`cadran`,step:40,position:[17.2307,2.4216,-.85],axis:[.9903,.1392,0]},{name:`vis_cadran_2`,label:`Vis de cadran 2`,group:`cadran`,step:41,position:[-16.3507,-5.9512,-.85],axis:[-.9397,-.342,0]},{name:`aiguille_heures`,label:`Aiguille des heures`,group:`aiguilles`,step:42,position:[0,0,.95],axis:[0,0,-1]},{name:`aiguille_minutes`,label:`Aiguille des minutes`,group:`aiguilles`,step:43,position:[0,0,1.3],axis:[0,0,-1]},{name:`aiguille_seconde`,label:`Aiguille de petite seconde`,group:`aiguilles`,step:44,position:[0,-9,.6],axis:[0,0,-1]},{name:`carrure`,label:`Carrure et pendant`,group:`boite`,step:45,position:[0,0,-1.85],axis:[0,0,-1]},{name:`lunette`,label:`Lunette`,group:`lunette`,step:48,position:[0,0,1.2],axis:[0,0,-1]},{name:`fond`,label:`Fond`,group:`fond`,step:50,position:[0,0,-4.9],axis:[0,0,-1]},{name:`glace`,label:`Glace saphir`,group:`verre`,step:48,position:[0,0,2.6],axis:[0,0,-1]},{name:`glace_fond`,label:`Glace saphir de fond`,group:`verre`,step:50,position:[0,0,-6],axis:[0,0,-1]},{name:`couronne`,label:`Couronne`,group:`boite`,step:46,position:[0,26.5,-1.85],axis:[0,1,0]},{name:`beliere`,label:`Bélière`,group:`boite`,step:45,position:[0,23.2,-1.85],axis:[-1,0,0]},{name:`vis_fixage_1`,label:`Vis de fixage en boîte 1`,group:`boite`,step:49,position:[-9.8196,14.0239,-2.04],axis:[0,0,-1]},{name:`vis_fixage_2`,label:`Vis de fixage en boîte 2`,group:`boite`,step:49,position:[3.2667,-16.8055,-2.04],axis:[0,0,-1]}],a=[{order:1,label:`Platine`,parts:[`platine`],path:[[0,0,-40],[0,0,0]]},{order:2,label:`Empierrage de la platine`,parts:[`rubis_centre_bas`,`rubis_moyenne_bas`,`rubis_seconde_bas`,`rubis_echappement_bas`,`rubis_ancre_bas`],path:[[0,0,-20],[0,0,0]]},{order:3,label:`Amortisseur inférieur`,parts:[`amortisseur_bas`,`rubis_balancier_bas`,`contre_pivot_bas`,`ressort_amortisseur_bas`],path:[[0,0,-20],[0,0,0]]},{order:4,label:`Tirette`,parts:[`tirette`],path:[[0,0,20],[0,0,0]]},{order:5,label:`Vis de tirette`,parts:[`vis_tirette`],path:[[0,0,20],[0,0,0]]},{order:6,label:`Pignon de remontoir`,parts:[`pignon_remontoir`],path:[[0,0,20],[0,0,0]]},{order:7,label:`Pignon coulant`,parts:[`pignon_coulant`],path:[[0,-.22,20],[0,-.22,0],[0,0,0]]},{order:8,label:`Tige de remontoir`,parts:[`tige_remontoir`,`couronne`],path:[[0,30,0],[0,0,0]]},{order:9,label:`Bascule`,parts:[`bascule`],path:[[0,0,20],[0,0,0]]},{order:10,label:`Ressort de bascule`,parts:[`ressort_bascule`],path:[[0,0,20],[0,0,0]]},{order:11,label:`Renvois`,parts:[`renvoi`,`renvoi_intermediaire`],path:[[0,0,20],[0,0,0]]},{order:12,label:`Sautoir de tirette`,parts:[`sautoir_tirette`],path:[[0,0,20],[0,0,0]]},{order:13,label:`Vis de sautoir`,parts:[`vis_sautoir`],path:[[0,0,20],[0,0,0]]},{order:14,label:`Roue d’échappement`,parts:[`roue_echappement`],path:[[0,0,-24],[0,0,0]]},{order:15,label:`Roue moyenne`,parts:[`roue_moyenne`],path:[[0,0,-24],[0,0,0]]},{order:16,label:`Roue de centre`,parts:[`roue_centre`],path:[[0,0,-24],[0,0,0]]},{order:17,label:`Roue de seconde`,parts:[`roue_seconde`],path:[[0,0,-24],[0,0,0]]},{order:18,label:`Barillet`,parts:[`tambour_barillet`,`ressort_moteur`,`arbre_barillet`,`couvercle_barillet`],path:[[0,0,-24],[0,0,0]]},{order:19,label:`Pont de barillet`,parts:[`pont_barillet`],path:[[0,0,-26],[0,0,0]]},{order:20,label:`Vis de pont de barillet`,parts:[`vis_pont_barillet_1`,`vis_pont_barillet_2`,`vis_pont_barillet_3`],path:[[0,0,-24],[0,0,0]]},{order:21,label:`Pont de rouage`,parts:[`pont_rouage`,`chaton_centre`,`rubis_centre_haut`,`chaton_moyenne`,`rubis_moyenne_haut`,`chaton_seconde`,`rubis_seconde_haut`,`chaton_echappement`,`rubis_echappement_haut`],path:[[0,0,-26],[0,0,0]]},{order:22,label:`Vis de pont de rouage`,parts:[`vis_pont_rouage_1`,`vis_pont_rouage_2`,`vis_pont_rouage_3`],path:[[0,0,-24],[0,0,0]]},{order:23,label:`Bague de roue de couronne`,parts:[`bague_couronne`],path:[[0,0,-20],[0,0,0]]},{order:24,label:`Roue de couronne`,parts:[`roue_couronne`],path:[[0,0,-20],[0,0,0]]},{order:25,label:`Vis de roue de couronne`,parts:[`vis_couronne`],path:[[0,0,-20],[0,0,0]]},{order:26,label:`Ressort de cliquet`,parts:[`ressort_cliquet`],path:[[0,0,-20],[0,0,0]]},{order:27,label:`Cliquet`,parts:[`cliquet`],path:[[0,0,-20],[0,0,0]]},{order:28,label:`Vis de cliquet`,parts:[`vis_cliquet`,`vis_ressort_cliquet`],path:[[0,0,-20],[0,0,0]]},{order:29,label:`Rochet`,parts:[`rochet`],path:[[0,0,-20],[0,0,0]]},{order:30,label:`Vis de rochet`,parts:[`vis_rochet`],path:[[0,0,-20],[0,0,0]]},{order:31,label:`Ancre`,parts:[`ancre`,`palette_entree`,`palette_sortie`],path:[[0,0,-24],[0,0,0]]},{order:32,label:`Pont d’ancre`,parts:[`pont_ancre`,`rubis_ancre_haut`],path:[[0,0,-24],[0,0,0]]},{order:33,label:`Vis de pont d’ancre`,parts:[`vis_pont_ancre_1`,`vis_pont_ancre_2`],path:[[0,0,-24],[0,0,0]]},{order:34,label:`Balancier-spiral et coq`,parts:[`balancier`,`vis_balancier_01`,`vis_balancier_02`,`vis_balancier_03`,`vis_balancier_04`,`vis_balancier_05`,`vis_balancier_06`,`vis_balancier_07`,`vis_balancier_08`,`vis_balancier_09`,`vis_balancier_10`,`plateau`,`ellipse`,`virole`,`spiral`,`coq`,`amortisseur_haut`,`rubis_balancier_haut`,`contre_pivot_haut`,`ressort_amortisseur_haut`,`porte_piton`,`piton`,`raquette`],path:[[0,0,-28],[0,0,0]]},{order:35,label:`Vis de coq`,parts:[`vis_coq`],path:[[0,0,-24],[0,0,0]]},{order:36,label:`Chaussée`,parts:[`chaussee`],path:[[0,0,20],[0,0,0]]},{order:37,label:`Roue de minuterie`,parts:[`roue_minuterie`],path:[[0,0,20],[0,0,0]]},{order:38,label:`Roue des heures`,parts:[`roue_heures`],path:[[0,0,20],[0,0,0]]},{order:39,label:`Cadran`,parts:[`cadran`],path:[[0,0,26],[0,0,0]]},{order:40,label:`Vis de cadran 1`,parts:[`vis_cadran_1`],path:[[11.884,1.67,0],[0,0,0]]},{order:41,label:`Vis de cadran 2`,parts:[`vis_cadran_2`],path:[[-11.276,-4.104,0],[0,0,0]]},{order:42,label:`Aiguille des heures`,parts:[`aiguille_heures`],path:[[0,0,22],[0,0,0]]},{order:43,label:`Aiguille des minutes`,parts:[`aiguille_minutes`],path:[[0,0,22],[0,0,0]]},{order:44,label:`Aiguille de petite seconde`,parts:[`aiguille_seconde`],path:[[0,0,22],[0,0,0]]},{order:45,label:`Emboîtage du mouvement`,parts:[`carrure`,`beliere`],path:[[0,0,-40],[0,0,0]]},{order:46,label:`Tige et couronne`,parts:[`tige_remontoir`,`couronne`],path:[[0,40,0],[0,0,0]]},{order:47,label:`Rabattement de la bélière`,parts:[`beliere`]},{order:48,label:`Lunette et glace`,parts:[`lunette`,`glace`],path:[[0,0,26],[0,0,0]]},{order:49,label:`Vis de fixage`,parts:[`vis_fixage_1`,`vis_fixage_2`],path:[[0,0,-24],[0,0,0]]},{order:50,label:`Fond et glace de fond`,parts:[`fond`,`glace_fond`],path:[[0,0,-26],[0,0,0]]}],o=i,s=a,c=i.map(e=>e.name),l=new Map(o.map(e=>[e.name,e]));function u(e){let t=l.get(e);if(t===void 0)throw Error(`Unknown part "${e}"`);return t}function d(e){let t=s[e-1];if(t===void 0)throw RangeError(`No assembly step ${e}`);return t}var f=[0,0,0],p={ressort_moteur:`tambour_barillet`,couvercle_barillet:`tambour_barillet`,aiguille_seconde:`roue_seconde`,aiguille_minutes:`chaussee`,aiguille_heures:`roue_heures`,arbre_barillet:`rochet`,vis_rochet:`rochet`,pignon_coulant:`pignon_remontoir`,tige_remontoir:`pignon_remontoir`,couronne:`pignon_remontoir`},m=-.35,h=new Map([[`roue_centre`,{driver:`train`,ratio:1}],[`chaussee`,{driver:`display`,ratio:1}],[`rochet`,{driver:`winding`,ratio:1}]]);function g(e,t){let n=u(e).gears??[],r=n.find(e=>e.meshesWith===t)??n.find(e=>e.kind===`wheel`);if(r===void 0)throw Error(`${e} has no teeth to mesh with ${t}`);return r.teeth}function _(){let e=new Map(h);for(let[t,{driver:n,ratio:r}]of e)for(let{name:i,gears:a}of o)!e.has(i)&&a?.some(e=>e.meshesWith===t)&&e.set(i,{driver:n,ratio:-r*g(t,i)/g(i,t)});return e}var v=function(){let e=_();e.set(`ancre`,{driver:`fork`,ratio:1}),e.set(`balancier`,{driver:`balance`,ratio:1}),e.set(`cliquet`,{driver:`click`,ratio:1}),e.set(`ressort_cliquet`,{driver:`click`,ratio:m});for(let{name:t,carriedBy:n}of o){if(t===`spiral`)continue;let r=p[t]??n,i=r&&e.get(r);i&&e.set(t,i)}return e}(),y=3.4,b=22,x=Math.PI/180,S=y*Math.tan(5*x)/(Math.sin(b*x)+Math.tan(5*x)*Math.cos(b*x));function C(e){if(Math.abs(e)>=b)return-Math.sign(e)*5;let t=e*x;return-Math.atan2(S*Math.sin(t),y-S*Math.cos(t))/x}function w(e,t){let n=t*(e.length-1),r=Math.min(e.length-2,Math.max(0,Math.floor(n))),[i,a]=[e[r]??0,e[r+1]??0];return i+(a-i)*(n-r)}var T=24;function E(e,t){let n=Math.floor(e/2)*T,i=(5-t)/10;return n+(e%2==0?w(r.out,i):w(r.back,1-i))}function D(){return{train:0,display:0,winding:0,click:0,fork:0,balance:0}}function O(e,t){let n=v.get(e);return n===void 0?0:n.ratio*t[n.driver]}var k=[0,0,0,0,0,0,0,0,0,10.3,10.3,10.3,10.3,10.3,10.3,10.3,10.3,10.3,10.3,10.2,10.1,10.1,10,9.8,9.6,9.4,9.2,8.9,8.6,8.3,8,7.6,7.3,7,6.7,6.3,6,5.7,5.3,5,4.6,4.3,3.9,3.5,3.2,2.8,2.4,2.1,1.7,1.4,1,.6,.2,0,0,0,0,0,0,0];function A(e,t){e.winding=-t,e.click=-function(e){let t=(e%6+6)%6;return k[Math.min(k.length-1,Math.floor(t*10))]??0}(t)}var j=5,ee=86400,M=34,te=.02,ne=v.get(`roue_echappement`)?.ratio??1,re=.9,ie=.7,ae=class{mechanism=D();amplitude=0;fullAmplitude=270;beatError=0;rate=0;onBeat;#e=!1;#t=0;#n=0;#r=0;get running(){return this.#e}get beats(){return this.#n}get time(){return this.#n/j+this.#r*10}start(){this.#e=!0,this.amplitude<M&&(this.amplitude=M)}stop(){this.#e=!1}halt(){this.#e=!1,this.amplitude=0,this.#o()}setTime(e){let t=Math.floor(e*j);this.#n=t+Math.abs(t-this.#n)%2,this.#r=0,this.#o()}setHands(e){this.#r=e,this.#o()}wind(e){A(this.mechanism,e)}advance(e){let t=Math.max(1,Math.ceil(Math.min(e,1)/te));e>1&&this.#e&&(this.#n+=2*Math.floor((e-1)*j/2));let n=Math.min(e,1)/t;for(let e=0;e<t;e++)this.#i(n);this.#o()}#i(e){let t=this.#e?this.fullAmplitude:0;if(this.amplitude+=(t-this.amplitude)*(1-Math.exp(-e/(this.#e?re:ie))),!this.#e&&this.amplitude<.05&&(this.amplitude=0),this.amplitude===0)return;this.#t=(this.#t+e*j*(1+this.rate/ee))%2;let n=this.#a();(this.#n%2==0?n>=b:n<=-b)&&(this.#n++,this.onBeat?.(this.#n))}#a(){return this.beatError+this.amplitude*Math.sin(this.#t*Math.PI)}#o(){let{mechanism:e}=this;e.balance=this.#a(),e.fork=C(e.balance),e.train=-E(this.#n,e.fork)/ne,e.display=e.train+this.#r}};function oe(e,t=new Date){let[n=0,r=0,i=0]=new Intl.DateTimeFormat(`en-GB`,{timeZone:e,hour:`2-digit`,minute:`2-digit`,second:`2-digit`,hourCycle:`h23`}).format(t).split(`:`).map(Number);return n%12*3600+r*60+i+t.getMilliseconds()/1e3}var se=e=>Math.min(1,Math.max(0,e)),ce=se,N=e=>{let t=se(e);return t*t*t*(t*(6*t-15)+10)},le=e=>{let t=1-se(e);return 1-(.3*t**2.2+.7*t**4.5)};function ue(e,t,n){return[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n]}var de=(e,t)=>Math.hypot(t[0]-e[0],t[1]-e[1],t[2]-e[2]);function fe(e,t){let n=e.at(-1);if(n===void 0)throw RangeError(`A path needs a point`);let r=e.map((t,n)=>de(e[n-1]??t,t)),i=t*r.reduce((e,t)=>e+t,0),a=e[0]??n;for(let[n,o]of e.entries()){let e=r[n]??0;if(i<e&&t<1)return ue(a,o,i/e);i-=e,a=o}return n}var P={offset:f,turn:0},pe=1.1,me=2.95,he=e=>e.startsWith(`vis_`)&&u(e).carriedBy===void 0;function ge(e,t){if(!he(e))return 0;let{axis:n}=u(e),r=t[0]*n[0]+t[1]*n[1]+t[2]*n[2];return 360/pe*Math.min(me,Math.max(-2.95,r))}var _e=class{duration;stops;#e=new Map;constructor(e,t){this.stops=t,this.duration=Math.max(...e.map(e=>e.during[1]));for(let t of e.toSorted((e,t)=>e.during[0]-t.during[0]))for(let e of t.parts){let n=this.#e.get(e)??[],r=n.at(-1);if(r&&r.during[1]>t.during[0])throw Error(`Two moves of ${e} overlap at ${t.during[0]}`);n.push(t),this.#e.set(e,n)}}get instants(){return[...new Set([...this.#e.values()].flat().flatMap(e=>e.during))].toSorted((e,t)=>e-t)}get parts(){return[...this.#e.keys()]}poseOf(e,t){let n=this.#e.get(e),r=n?.[0];if(n===void 0||r===void 0)return P;let i=n.findLast(e=>e.during[0]<=t)??r,[a,o]=i.during;if(t<a&&i.enters||t>o&&i.leaves)return;let s=(i.ease??ce)((t-a)/(o-a)),c=fe(i.path,s),[l,u]=i.turn??[0,0];return{offset:c,turn:l+(u-l)*s+ge(e,c)}}},ve=[0,0,.135],ye=[`tige_remontoir`,`couronne`],be=[`tirette`,`vis_tirette`];function xe(e,t){let n=s.filter(({parts:t})=>t.includes(e)),r=n[t-1];if(r===void 0)throw Error(`${e} has ${n.length} steps, not ${t}`);return r.order}var Se=xe(`tige_remontoir`,1),Ce=xe(`tige_remontoir`,2),F=xe(`beliere`,1),we=xe(`beliere`,2),Te=F-.65,Ee=.05;function I({order:e,parts:t,path:n=[f]}){return{parts:t,during:[e-1,e],path:n,enters:!0}}var et=new _e(s.flatMap(function(e){let t=e.order-1;switch(e.order){case Se:return[{parts:be,during:[t,t+Ee],path:[f,ve]},{...I(e),during:[t+Ee,e.order-Ee]},{parts:be,during:[e.order-Ee,e.order],path:[ve,f]}];case F:return[{parts:be,during:[t,t+Ee],path:[f,ve]},{parts:ye,during:[t+Ee,Te],path:[f,[0,40,0]],leaves:!0},{...I({...e,parts:[`carrure`]}),during:[Te,e.order]},{...I({...e,parts:[`beliere`]}),during:[Te,e.order],turn:[-85,-85]}];case Ce:return[{...I(e),during:[t,e.order-Ee]},{parts:be,during:[e.order-Ee,e.order],path:[ve,f]}];case we:return[{parts:e.parts,during:[t,e.order],path:[f],turn:[-85,0]}];default:return[I(e)]}}),{stemOut:Te}),L={phone:new URL(`/montre-gousset/jeu/_astro/watch-phone.BmB2wNg7.glb`,``+import.meta.url).href,desktop:new URL(`/montre-gousset/jeu/_astro/watch-desktop.ucj4ZNkV.glb`,``+import.meta.url).href},R=`attached`,tt=1e3,nt=1001,rt=1002,it=1003,at=1004,ot=1005,st=1006,ct=1007,lt=1008,ut=1009,dt=1010,ft=1011,pt=1012,mt=1013,ht=1014,gt=1015,_t=1016,vt=1017,yt=1018,bt=1020,xt=35902,St=35899,Ct=1021,wt=1022,Tt=1023,Et=1026,en=1027,tn=1028,nn=1029,rn=1030,an=1031,on=1033,sn=33776,cn=33777,ln=33778,un=33779,dn=35840,fn=35841,pn=35842,mn=35843,hn=36196,gn=37492,_n=37496,vn=37488,yn=37489,bn=37490,xn=37491,Sn=37808,Cn=37809,wn=37810,Tn=37811,En=37812,er=37813,tr=37814,nr=37815,rr=37816,ir=37817,ar=37818,or=37819,sr=37820,cr=37821,lr=36492,ur=36494,dr=36495,fr=36283,pr=36284,mr=36285,hr=36286,gr=2300,_r=2301,vr=2302,yr=2303,br=2400,xr=2401,Sr=2402,Cr=2500,wr=3200,Tr=`srgb`,Er=`srgb-linear`,ei=`linear`,ti=`srgb`,ni=7680,ri=35044,ii=2e3;function ai(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function oi(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function si(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function ci(){let e=si(`canvas`);return e.style.display=`block`,e}var li={};function ui(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function di(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=di(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=di(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function fi(...e){let t=e.join(` `);t in li||(li[t]=!0,z(...e))}function pi(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var mi={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},gi=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),_i=1234567,vi=Math.PI/180,yi=180/Math.PI;function bi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(gi[e&255]+gi[e>>8&255]+gi[e>>16&255]+gi[e>>24&255]+`-`+gi[t&255]+gi[t>>8&255]+`-`+gi[t>>16&15|64]+gi[t>>24&255]+`-`+gi[n&63|128]+gi[n>>8&255]+`-`+gi[n>>16&255]+gi[n>>24&255]+gi[r&255]+gi[r>>8&255]+gi[r>>16&255]+gi[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function xi(e,t){return(e%t+t)%t}function Si(e,t,n){return(1-n)*e+n*t}function Ci(e){return 2**Math.floor(Math.log2(e))}function wi(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function Ti(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=wi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ei(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=wi(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var H={DEG2RAD:vi,RAD2DEG:yi,generateUUID:bi,clamp:V,euclideanModulo:xi,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:Si,damp:function(e,t,n,r){return Si(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(xi(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(_i=e);let t=_i+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*vi},radToDeg:function(e){return e*yi},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:Ci,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:Ei,denormalize:Ti},U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ea=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(na.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(na.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ta.copy(this).projectOnVector(e),this.sub(ta)}reflect(e){return this.sub(ta.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ta=new W,na=new ea,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return fi(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(ra.makeScale(e,t)),this}rotate(e){return fi(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(ra.makeRotation(-e)),this}translate(e,t){return fi(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(ra.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ra=new G,ia=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),aa=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),K=function(){let e={enabled:!0,workingColorSpace:Er,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=oa(e.r),e.g=oa(e.g),e.b=oa(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=sa(e.r),e.g=sa(e.g),e.b=sa(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ei:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Er]:{primaries:t,whitePoint:r,transfer:ei,toXYZ:ia,fromXYZ:aa,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Tr},outputColorSpaceConfig:{drawingBufferColorSpace:Tr}},[Tr]:{primaries:t,whitePoint:r,transfer:ti,toXYZ:ia,fromXYZ:aa,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Tr}}}),e}();function oa(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function sa(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var ca,la=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{ca===void 0&&(ca=si(`canvas`)),ca.width=e.width,ca.height=e.height;let t=ca.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=ca}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=si(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=oa(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(oa(t[e]/255)*255):t[e]=oa(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ua=0,da=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ua++}),this.uuid=bi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(fa(r[t].image)):e.push(fa(r[t]))}else e=fa(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function fa(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?la.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var pa=0,ma=new W,ha=class e extends hi{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=nt,i=nt,a=st,o=lt,s=Tt,c=ut,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pa++}),this.uuid=bi(),this.name=``,this.source=new da(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ma).x}get height(){return this.source.getSize(ma).y}get depth(){return this.source.getSize(ma).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tt:e.x-=Math.floor(e.x);break;case nt:e.x=e.x<0?0:1;break;case rt:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case tt:e.y-=Math.floor(e.y);break;case nt:e.y=e.y<0?0:1;break;case rt:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ha.DEFAULT_IMAGE=null,ha.DEFAULT_MAPPING=300,ha.DEFAULT_ANISOTROPY=1;var ga=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:st,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ga(0,0,e,t),this.scissorTest=!1,this.viewport=new ga(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ha({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:st,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new da(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},va=class extends _a{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends ha{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=it,this.minFilter=it,this.wrapR=nt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ba=class extends ha{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=it,this.minFilter=it,this.wrapR=nt,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/xa.setFromMatrixColumn(e,0).length(),i=1/xa.setFromMatrixColumn(e,1).length(),a=1/xa.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ca,e,wa)}lookAt(e,t,n){let r=this.elements;return eo.subVectors(e,t),eo.lengthSq()===0&&(eo.z=1),eo.normalize(),Ta.crossVectors(n,eo),Ta.lengthSq()===0&&(Math.abs(n.z)===1?eo.x+=1e-4:eo.z+=1e-4,eo.normalize(),Ta.crossVectors(n,eo)),Ta.normalize(),Ea.crossVectors(eo,Ta),r[0]=Ta.x,r[4]=Ea.x,r[8]=eo.x,r[1]=Ta.y,r[5]=Ea.y,r[9]=eo.y,r[2]=Ta.z,r[6]=Ea.z,r[10]=eo.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],ne=r[11],re=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*ne,i[12]=a*w+o*O+s*ee+c*re,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*ne,i[13]=l*w+u*O+d*ee+f*re,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*ne,i[14]=p*w+m*O+h*ee+g*re,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*ne,i[15]=_*w+v*O+y*ee+b*re,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=xa.set(r[0],r[1],r[2]).length(),o=xa.set(r[4],r[5],r[6]).length(),s=xa.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Sa.copy(this);let c=1/a,l=1/o,u=1/s;return Sa.elements[0]*=c,Sa.elements[1]*=c,Sa.elements[2]*=c,Sa.elements[4]*=l,Sa.elements[5]*=l,Sa.elements[6]*=l,Sa.elements[8]*=u,Sa.elements[9]*=u,Sa.elements[10]*=u,t.setFromRotationMatrix(Sa),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=ii,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=ii,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},xa=new W,Sa=new q,Ca=new W(0,0,0),wa=new W(1,1,1),Ta=new W,Ea=new W,eo=new W,to=new q,no=new ea,ro=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return to.makeRotationFromQuaternion(e),this.setFromRotationMatrix(to,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return no.setFromEuler(this),this.setFromQuaternion(no,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ro.DEFAULT_ORDER=`XYZ`;var io=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ao=0,oo=new W,so=new ea,co=new q,lo=new W,uo=new W,fo=new W,po=new ea,mo=new W(1,0,0),ho=new W(0,1,0),go=new W(0,0,1),_o={type:`added`},vo={type:`removed`},yo={type:`childadded`,child:null},bo={type:`childremoved`,child:null},xo=!0,So=!0,Co=class e extends hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ao++}),this.uuid=bi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new ro,r=new ea,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new G}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=xo,this.matrixWorldAutoUpdate=So,this.matrixWorldNeedsUpdate=!1,this.layers=new io,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.multiply(so),this}rotateOnWorldAxis(e,t){return so.setFromAxisAngle(e,t),this.quaternion.premultiply(so),this}rotateX(e){return this.rotateOnAxis(mo,e)}rotateY(e){return this.rotateOnAxis(ho,e)}rotateZ(e){return this.rotateOnAxis(go,e)}translateOnAxis(e,t){return oo.copy(e).applyQuaternion(this.quaternion),this.position.add(oo.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(mo,e)}translateY(e){return this.translateOnAxis(ho,e)}translateZ(e){return this.translateOnAxis(go,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(co.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?lo.copy(e):lo.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?co.lookAt(uo,lo,this.up):co.lookAt(lo,uo,this.up),this.quaternion.setFromRotationMatrix(co),r&&(co.extractRotation(r.matrixWorld),so.setFromRotationMatrix(co),this.quaternion.premultiply(so.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(_o),yo.child=e,this.dispatchEvent(yo),yo.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vo),bo.child=e,this.dispatchEvent(bo),bo.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),co.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),co.multiply(e.parent.matrixWorld)),e.applyMatrix4(co),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(_o),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,e,fo),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(uo,po,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return fi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xo}static set DEFAULT_MATRIX_AUTO_UPDATE(e){fi(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),xo=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return fi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),So}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){fi(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),So=e}};Co.DEFAULT_UP=new W(0,1,0);var wo=class extends Co{constructor(){super(),this.isGroup=!0,this.type=`Group`}},To={type:`move`},Eo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new wo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new wo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new wo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(To)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new wo;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},es={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ts={h:0,s:0,l:0},ns={h:0,s:0,l:0};function rs(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=xi(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=rs(i,r,e+1/3),this.g=rs(i,r,e),this.b=rs(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=Tr){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tr){let n=es[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=oa(e.r),this.g=oa(e.g),this.b=oa(e.b),this}copyLinearToSRGB(e){return this.r=sa(e.r),this.g=sa(e.g),this.b=sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tr){return K.workingToColorSpace(is.copy(this),e),Math.round(V(is.r*255,0,255))*65536+Math.round(V(is.g*255,0,255))*256+Math.round(V(is.b*255,0,255))}getHexString(e=Tr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace(is.copy(this),t);let n=is.r,r=is.g,i=is.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace(is.copy(this),t),e.r=is.r,e.g=is.g,e.b=is.b,e}getStyle(e=Tr){K.workingToColorSpace(is.copy(this),e);let t=is.r,n=is.g,r=is.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ts),this.setHSL(ts.h+e,ts.s+t,ts.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ts),e.getHSL(ns),ts.s===0&&(ts.h=ns.h),ns.s===0&&(ns.h=ts.h);let n=Si(ts.h,ns.h,t),r=Si(ts.s,ns.s,t),i=Si(ts.l,ns.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},is=new J;J.NAMES=es;var as=class extends Co{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ro,this.environmentIntensity=1,this.environmentRotation=new ro,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},os=new W,ss=new W,cs=new W,ls=new W,us=new W,ds=new W,fs=new W,ps=new W,ms=new W,hs=new W,gs=new ga,_s=new ga,vs=new ga,ys=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),os.subVectors(e,t),r.cross(os);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){os.subVectors(r,t),ss.subVectors(n,t),cs.subVectors(e,t);let a=os.dot(os),o=os.dot(ss),s=os.dot(cs),c=ss.dot(ss),l=ss.dot(cs),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ls)!==null&&ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ls)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ls.x),s.addScaledVector(a,ls.y),s.addScaledVector(o,ls.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return gs.setScalar(0),_s.setScalar(0),vs.setScalar(0),gs.fromBufferAttribute(e,t),_s.fromBufferAttribute(e,n),vs.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(gs,i.x),a.addScaledVector(_s,i.y),a.addScaledVector(vs,i.z),a}static isFrontFacing(e,t,n,r){return os.subVectors(n,t),ss.subVectors(e,t),os.cross(ss).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return os.subVectors(this.c,this.b),ss.subVectors(this.a,this.b),os.cross(ss).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;us.subVectors(r,n),ds.subVectors(i,n),ps.subVectors(e,n);let s=us.dot(ps),c=ds.dot(ps);if(s<=0&&c<=0)return t.copy(n);ms.subVectors(e,r);let l=us.dot(ms),u=ds.dot(ms);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(us,a);hs.subVectors(e,i);let f=us.dot(hs),p=ds.dot(hs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ds,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return fs.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(fs,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(us,a).addScaledVector(ds,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},bs=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ss.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ss.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ss.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ss):Ss.fromBufferAttribute(r,t),Ss.applyMatrix4(e.matrixWorld),this.expandByPoint(Ss);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Cs.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,Ss),Ss.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(rc),ic.subVectors(this.max,rc),ws.subVectors(e.a,rc),Ts.subVectors(e.b,rc),Es.subVectors(e.c,rc),!cc(sc,ws,Ts,Es,ic)))return!1;ec.subVectors(Ts,ws),tc.subVectors(Es,Ts),nc.subVectors(ws,Es);let t=[0,-ec.z,ec.y,0,-tc.z,tc.y,0,-nc.z,nc.y,ec.z,0,-ec.x,tc.z,0,-tc.x,nc.z,0,-nc.x,-ec.y,ec.x,0,-tc.y,tc.x,0,-nc.y,nc.x,0];return cc(t,ws,Ts,Es,ic)?(ac.crossVectors(ec,tc),t=[ac.x,ac.y,ac.z],cc(t,ws,Ts,Es,ic)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ss).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ss).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xs=[new W,new W,new W,new W,new W,new W,new W,new W],Ss=new W,Cs=new bs,ws=new W,Ts=new W,Es=new W,ec=new W,tc=new W,nc=new W,rc=new W,ic=new W,ac=new W,oc=new W,sc=[1,0,0,0,1,0,0,0,1];function cc(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){oc.fromArray(e,a);let o=i.x*Math.abs(oc.x)+i.y*Math.abs(oc.y)+i.z*Math.abs(oc.z),s=t.dot(oc),c=n.dot(oc),l=r.dot(oc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lc=new W,uc=new U,dc=0,fc=class extends hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ri,this.updateRanges=[],this.gpuType=gt,this.version=0,this._normalizationScale=e===void 0?void 0:wi(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)uc.fromBufferAttribute(this,t),uc.applyMatrix3(e),this.setXY(t,uc.x,uc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix3(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyMatrix4(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.applyNormalMatrix(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lc.fromBufferAttribute(this,t),lc.transformDirection(e),this.setXYZ(t,lc.x,lc.y,lc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ti(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ei(e,this.array):Math.round(e*t)}},pc=class extends fc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mc=class extends fc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hc=class extends fc{constructor(e,t,n){super(new Float32Array(e),t,n)}},gc=new bs,_c=new W,vc=new W,yc=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_c.subVectors(e,this.center);let t=_c.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_c,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_c.copy(e.center).add(vc)),this.expandByPoint(_c.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},bc=0,xc=new q,Sc=new Co,Cc=new W,wc=new bs,Tc=new bs,Ec=new W,el=new W,tl=new W,nl=class e extends hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bc++}),this.uuid=bi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(ai(e)?mc:pc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return xc.makeRotationFromQuaternion(e),this.applyMatrix4(xc),this}rotateX(e){return xc.makeRotationX(e),this.applyMatrix4(xc),this}rotateY(e){return xc.makeRotationY(e),this.applyMatrix4(xc),this}rotateZ(e){return xc.makeRotationZ(e),this.applyMatrix4(xc),this}translate(e,t,n){return xc.makeTranslation(e,t,n),this.applyMatrix4(xc),this}scale(e,t,n){return xc.makeScale(e,t,n),this.applyMatrix4(xc),this}lookAt(e){return Sc.lookAt(e),Sc.updateMatrix(),this.applyMatrix4(Sc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cc).negate(),this.translate(Cc.x,Cc.y,Cc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wc.setFromBufferAttribute(n),this.morphTargetsRelative?(el.addVectors(this.boundingBox.min,wc.min),tl.addVectors(this.boundingBox.max,wc.max),this.boundingBox.expandByPoint(el),this.boundingBox.expandByPoint(tl)):(this.boundingBox.expandByPoint(wc.min),this.boundingBox.expandByPoint(wc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(wc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tc.setFromBufferAttribute(n),this.morphTargetsRelative?(el.addVectors(wc.min,Tc.min),tl.addVectors(wc.max,Tc.max),wc.expandByPoint(el),wc.expandByPoint(tl)):(wc.expandByPoint(Tc.min),wc.expandByPoint(Tc.max))}wc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Ec.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Ec));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Ec.fromBufferAttribute(a,t),o&&(Cc.fromBufferAttribute(e,t),Ec.add(Cc)),r=Math.max(r,n.distanceToSquared(Ec))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new fc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new fc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Ec.fromBufferAttribute(e,t),Ec.normalize(),e.setXYZ(t,Ec.x,Ec.y,Ec.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fc(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},rl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ri,this.updateRanges=[],this.version=0,this.uuid=bi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=il(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=il(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function il(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=bi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var al=new W,ol=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:wi(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyMatrix4(e),this.setXYZ(t,al.x,al.y,al.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.applyNormalMatrix(e),this.setXYZ(t,al.x,al.y,al.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)al.fromBufferAttribute(this,t),al.transformDirection(e),this.setXYZ(t,al.x,al.y,al.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){ui(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new fc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ui(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Ti(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ei(e,this.data.array):Math.round(e*t)}},sl=new W,cl=new W,ll=new G,ul=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=sl.subVectors(n,t).cross(cl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(sl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ll.getNormalMatrix(e),r=this.coplanarPoint(sl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},dl=0,fl=class extends hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dl++}),this.uuid=bi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ul().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},pl=class extends fl{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ml,hl=new W,gl=new W,_l=new W,vl=new U,yl=new U,bl=new q,xl=new W,Sl=new W,Cl=new W,wl=new U,Tl=new U,El=new U,eu=class extends Co{constructor(e=new pl){if(super(),this.isSprite=!0,this.type=`Sprite`,ml===void 0){ml=new nl;let e=new rl(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ml.setIndex([0,1,2,0,2,3]),ml.setAttribute(`position`,new ol(e,3,0,!1)),ml.setAttribute(`uv`,new ol(e,2,3,!1))}this.geometry=ml,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),gl.setFromMatrixScale(this.matrixWorld),bl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),_l.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&gl.multiplyScalar(-_l.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;tu(xl.set(-.5,-.5,0),_l,a,gl,r,i),tu(Sl.set(.5,-.5,0),_l,a,gl,r,i),tu(Cl.set(.5,.5,0),_l,a,gl,r,i),wl.set(0,0),Tl.set(1,0),El.set(1,1);let o=e.ray.intersectTriangle(xl,Sl,Cl,!1,hl);if(o===null&&(tu(Sl.set(-.5,.5,0),_l,a,gl,r,i),Tl.set(0,1),(o=e.ray.intersectTriangle(xl,Cl,Sl,!1,hl))===null))return;let s=e.ray.origin.distanceTo(hl);s<e.near||s>e.far||t.push({distance:s,point:hl.clone(),uv:ys.getInterpolation(hl,xl,Sl,Cl,wl,Tl,El,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function tu(e,t,n,r,i,a){vl.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?yl.copy(vl):(yl.x=a*vl.x-i*vl.y,yl.y=i*vl.x+a*vl.y),e.copy(t),e.x+=yl.x,e.y+=yl.y,e.applyMatrix4(bl)}var nu=new W,ru=new W,iu=new W,au=new W,ou=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,nu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=nu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(nu.copy(this.origin).addScaledVector(this.direction,t),nu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ru.copy(e).add(t).multiplyScalar(.5),iu.copy(t).sub(e).normalize(),au.copy(this.origin).sub(ru);let i=e.distanceTo(t)*.5,a=-this.direction.dot(iu),o=au.dot(this.direction),s=-au.dot(iu),c=au.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ru).addScaledVector(iu,d),f}intersectSphere(e,t){if(e.radius<0)return null;nu.subVectors(e.center,this.origin);let n=nu.dot(this.direction),r=nu.dot(nu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,nu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,ne=C/w,re=1/w,ie=T-te*D,ae=E-ne*D,oe=O-te*A,se=k-ne*A,ce=j-te*M,N=ee-ne*M,le=ce*se-N*oe,ue=ie*N-ae*ce,de=oe*ae-se*ie;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let P=re*(le*D+ue*A+de*M);return(fe>0?P<0:P>0)?null:this.at(P/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},su=class extends fl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ro,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},cu=new q,lu=new ou,uu=new yc,du=new W,fu=new W,pu=new W,mu=new W,hu=new W,gu=new W,_u=new W,vu=new U,yu=new U,bu=new U,xu=new ga,Su=new ga,Cu=new W,wu=new W,Y=class extends Co{constructor(e=new nl,t=new su){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Su.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(xu.fromBufferAttribute(a[e],t),o?Su.addScaledVector(xu,r):Su.addScaledVector(xu.sub(n),r))}n.add(Su)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uu.copy(n.boundingSphere),uu.applyMatrix4(i),lu.copy(e.ray).recast(e.near),uu.containsPoint(lu.origin)===!1&&(lu.intersectSphere(uu,du)===null||lu.origin.distanceToSquared(du)>(e.far-e.near)**2)||(cu.copy(i).invert(),lu.copy(e.ray).applyMatrix4(cu),(n.boundingBox===null||lu.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,lu)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=Eu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=Eu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=Eu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=Eu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Tu(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;wu.copy(s),wu.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(wu);return c<n.near||c>n.far?null:{distance:c,point:wu.clone(),object:e}}function Eu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,fu),e.getVertexAttribute(`position`,c,pu),e.getVertexAttribute(`position`,l,mu);let u=Tu(e,t,n,r,fu,pu,mu,Cu);if(u){let t=new W;ys.getBarycoord(Cu,fu,pu,mu,t),i&&(e.getVertexAttribute(`uv`,s,vu),e.getVertexAttribute(`uv`,c,yu),e.getVertexAttribute(`uv`,l,bu),u.uv=new U().addScaledVector(vu,t.x).addScaledVector(yu,t.y).addScaledVector(bu,t.z)),a&&(e.getVertexAttribute(`uv1`,s,vu),e.getVertexAttribute(`uv1`,c,yu),e.getVertexAttribute(`uv1`,l,bu),u.uv1=new U().addScaledVector(vu,t.x).addScaledVector(yu,t.y).addScaledVector(bu,t.z)),o&&(e.getVertexAttribute(`normal`,s,hu),e.getVertexAttribute(`normal`,c,gu),e.getVertexAttribute(`normal`,l,_u),u.normal=new W().addScaledVector(hu,t.x).addScaledVector(gu,t.y).addScaledVector(_u,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};ys.getNormal(fu,pu,mu,n.normal),u.face=n,u.barycoord=t}return u}var ed=new ga,td=new ga,nd=new ga,rd=new ga,id=new ga,ad=new W,od=new yc,sd=new q,cd=new ou,ld=class extends Y{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=R,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new bs),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ad),this.boundingBox.expandByPoint(ad)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new yc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,ad),this.boundingSphere.expandByPoint(ad)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),od.copy(this.boundingSphere),od.applyMatrix4(r),e.ray.intersectsSphere(od)!==!1&&(sd.copy(r).invert(),cd.copy(e.ray).applyMatrix4(sd),this.boundingBox===null||cd.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,cd))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(id.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,id),n.x=id.x,n.y=id.y,n.z=id.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ga,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;td.fromBufferAttribute(r.attributes.skinIndex,e),nd.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(ed.copy(t),t.set(0,0,0,0)):(ed.set(t.x,t.y,t.z,1),t.set(0,0,0)),ed.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=nd.getComponent(e);if(r!==0){let i=td.getComponent(e);rd.copy(ed).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(rd,r)}}return t.isVector4&&(t.w=ed.w),t.applyMatrix4(this.bindMatrixInverse)}},ud=class extends Co{constructor(){super(),this.isBone=!0,this.type=`Bone`}},dd=class extends ha{constructor(e=null,t=1,n=1,r,i,a,o,s,c=it,l=it,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fd=new q,pd=new q,md=class e{constructor(e=[],t=[]){this.uuid=bi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:pd;fd.multiplyMatrices(i,t[r]),fd.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dd(t,e,e,Tt,gt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new ud),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},hd=class extends fc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},gd=new q,_d=new q,vd=[],yd=new bs,bd=new q,xd=new Y,Sd=new yc,Cd=class extends Y{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new hd(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,bd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new bs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gd),yd.copy(e.boundingBox).applyMatrix4(gd),this.boundingBox.union(yd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,gd),Sd.copy(e.boundingSphere).applyMatrix4(gd),this.boundingSphere.union(Sd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(xd.geometry=this.geometry,xd.material=this.material,xd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sd.copy(this.boundingSphere),Sd.applyMatrix4(n),e.ray.intersectsSphere(Sd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,gd),_d.multiplyMatrices(n,gd),xd.matrixWorld=_d,xd.raycast(e,vd);for(let e=0,n=vd.length;e<n;e++){let n=vd[e];n.instanceId=i,n.object=this,t.push(n)}vd.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new hd(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dd(new Float32Array(r*this.count),r,this.count,tn,gt));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},wd=new yc,Td=new U(.5,.5),Ed=new W,ef=class{constructor(e=new ul,t=new ul,n=new ul,r=new ul,i=new ul,a=new ul){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=ii,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wd.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wd.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wd)}intersectsSprite(e){return wd.center.set(0,0,0),wd.radius=.7071067811865476+Td.distanceTo(e.center),wd.applyMatrix4(e.matrixWorld),this.intersectsSphere(wd)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ed.x=r.normal.x>0?e.max.x:e.min.x,Ed.y=r.normal.y>0?e.max.y:e.min.y,Ed.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ed)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new q,nf=class e{constructor(){this.coordinateSystem=ii,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ef),n[e].setFromProjectionMatrix(tf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ef),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rf=class extends fl{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},af=new W,of=new W,sf=new q,cf=new ou,lf=new yc,uf=new W,df=new W,ff=class extends Co{constructor(e=new nl,t=new rf){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)af.fromBufferAttribute(t,e-1),of.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=af.distanceTo(of);e.setAttribute(`lineDistance`,new hc(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lf.copy(n.boundingSphere),lf.applyMatrix4(r),lf.radius+=i,e.ray.intersectsSphere(lf)===!1)return;sf.copy(r).invert(),cf.copy(e.ray).applyMatrix4(sf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=pf(this,e,cf,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=pf(this,e,cf,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=pf(this,e,cf,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=pf(this,e,cf,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function pf(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(af.fromBufferAttribute(s,i),of.fromBufferAttribute(s,a),n.distanceSqToSegment(af,of,uf,df)>r)return;uf.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(uf);if(!(c<t.near||c>t.far))return{distance:c,point:df.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var mf=new W,hf=new W,gf=class extends ff{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)mf.fromBufferAttribute(t,e),hf.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+mf.distanceTo(hf);e.setAttribute(`lineDistance`,new hc(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},_f=class extends ff{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},vf=class extends fl{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},yf=new q,bf=new ou,xf=new yc,Sf=new W,Cf=class extends Co{constructor(e=new nl,t=new vf){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xf.copy(n.boundingSphere),xf.applyMatrix4(r),xf.radius+=i,e.ray.intersectsSphere(xf)===!1)return;yf.copy(r).invert(),bf.copy(e.ray).applyMatrix4(yf);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Sf.fromBufferAttribute(l,n),wf(Sf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Sf.fromBufferAttribute(l,a),wf(Sf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function wf(e,t,n,r,i,a,o){let s=bf.distanceSqToPoint(e);if(s<n){let n=new W;bf.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Tf=class extends ha{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ef=class extends ha{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ep=class extends ha{constructor(e,t,n=ht,r,i,a,o=it,s=it,c,l=Et,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new da(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},tp=class extends ep{constructor(e,t=ht,n=301,r,i,a=it,o=it,s,c=Et){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},np=class extends ha{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},rp=class e extends nl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hc(c,3)),this.setAttribute(`normal`,new hc(l,3)),this.setAttribute(`uv`,new hc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ip=class e extends nl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new hc(a,3)),this.setAttribute(`normal`,new hc(o,3)),this.setAttribute(`uv`,new hc(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ap=class e extends nl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new hc(i,3)),this.setAttribute(`normal`,new hc(i.slice(),3)),this.setAttribute(`uv`,new hc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},op=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},sp=class extends op{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},cp=class extends sp{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function lp(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var up=new W,dp=new W,fp=new lp,pp=new lp,mp=new lp,hp=class extends op{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(dp.subVectors(r[0],r[1]).add(r[0]),c=dp);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(up.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=up),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),fp.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),pp.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),mp.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(fp.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),pp.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),mp.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(fp.calc(s),pp.calc(s),mp.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function gp(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function _p(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function vp(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var yp=class extends op{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(vp(e,r.x,i.x,a.x,o.x),vp(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bp=class extends op{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(vp(e,r.x,i.x,a.x,o.x),vp(e,r.y,i.y,a.y,o.y),vp(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xp=class extends op{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sp=class extends op{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cp=class extends op{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(_p(e,r.x,i.x,a.x),_p(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wp=class extends op{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(_p(e,r.x,i.x,a.x),_p(e,r.y,i.y,a.y),_p(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tp=class extends op{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(gp(o,s.x,c.x,l.x,u.x),gp(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},Ep=Object.freeze({__proto__:null,ArcCurve:cp,CatmullRomCurve3:hp,CubicBezierCurve:yp,CubicBezierCurve3:bp,EllipseCurve:sp,LineCurve:xp,LineCurve3:Sp,QuadraticBezierCurve:Cp,QuadraticBezierCurve3:wp,SplineCurve:Tp}),em=class extends op{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ep[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ep[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},tm=class extends em{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xp(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Cp(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new yp(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Tp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new sp(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},nm=class extends tm{constructor(e){super(e),this.uuid=bi(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new tm().fromJSON(n))}return this}};function rm(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=im(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=dm(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return om(a,o,n,s,c,l,0),o}function im(e,t,n,r,i){let a;if(i===ch(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ah(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ah(i/r|0,e[i],e[i+1],a);return a&&wm(a,a.next)&&(oh(a),a=a.next),a}function am(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(wm(n,n.next)||Cm(n.prev,n,n.next)===0)){if(oh(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function om(e,t,n,r,i,a,o){if(!e)return;!o&&a&&gm(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?cm(e,r,i,a):sm(e))t.push(c.i,e.i,l.i),oh(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=lm(am(e),t),om(e,t,n,r,i,a,2)):o===2&&um(e,t,n,r,i,a):om(am(e),t,n,r,i,a,1);break}}}function sm(e){let t=e.prev,n=e,r=e.next;if(Cm(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&xm(i,s,a,c,o,l,m.x,m.y)&&Cm(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cm(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Cm(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=vm(p,m,t,n,r),v=vm(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&xm(s,u,c,d,l,f,y.x,y.y)&&Cm(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&xm(s,u,c,d,l,f,b.x,b.y)&&Cm(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&xm(s,u,c,d,l,f,y.x,y.y)&&Cm(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&xm(s,u,c,d,l,f,b.x,b.y)&&Cm(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function lm(e,t){let n=e;do{let r=n.prev,i=n.next.next;!wm(r,i)&&Tm(r,n,n.next,i)&&nh(r,i)&&nh(i,r)&&(t.push(r.i,n.i,i.i),oh(n),oh(n.next),n=e=i),n=n.next}while(n!==e);return am(n)}function um(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Sm(o,e)){let s=ih(o,e);o=am(o,o.next),s=am(s,s.next),om(o,t,n,r,i,a,0),om(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function dm(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=im(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ym(o))}i.sort(fm);for(let e=0;e<i.length;e++)n=pm(i[e],n);return n}function fm(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function pm(e,t){let n=mm(e,t);if(!n)return t;let r=ih(n,e);return am(r,r.next),am(n,n.next)}function mm(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(wm(e,n))return n;do{if(wm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&bm(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);nh(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&hm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function hm(e,t){return Cm(e.prev,e,t.prev)<0&&Cm(t.next,e,e.next)<0}function gm(e,t,n,r){let i=e;do i.z===0&&(i.z=vm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,_m(i)}function _m(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function vm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ym(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function bm(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function xm(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&bm(e,t,n,r,i,a,o,s)}function Sm(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!th(e,t)&&(nh(e,t)&&nh(t,e)&&rh(e,t)&&(Cm(e.prev,e,t.prev)||Cm(e,t.prev,t))||wm(e,t)&&Cm(e.prev,e,e.next)>0&&Cm(t.prev,t,t.next)>0)}function Cm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wm(e,t){return e.x===t.x&&e.y===t.y}function Tm(e,t,n,r){let i=eh(Cm(e,t,n)),a=eh(Cm(e,t,r)),o=eh(Cm(n,r,e)),s=eh(Cm(n,r,t));return!!(i!==a&&o!==s||i===0&&Em(e,n,t)||a===0&&Em(e,r,t)||o===0&&Em(n,e,r)||s===0&&Em(n,t,r))}function Em(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function eh(e){return e>0?1:e<0?-1:0}function th(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Tm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function nh(e,t){return Cm(e.prev,e,e.next)<0?Cm(e,t,e.next)>=0&&Cm(e,e.prev,t)>=0:Cm(e,t,e.prev)<0||Cm(e,e.next,t)<0}function rh(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function ih(e,t){let n=sh(e.i,e.x,e.y),r=sh(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ah(e,t,n,r){let i=sh(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function oh(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function sh(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ch(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var lh=class{static triangulate(e,t,n=2){return rm(e,t,n)}},uh=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];dh(e),fh(n,e);let a=e.length;t.forEach(dh);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,fh(n,t[e]);let o=lh.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function dh(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function fh(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var ph=class e extends nl{constructor(e=new nm([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new hc(r,3)),this.setAttribute(`uv`,new hc(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?mh:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;uh.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];uh.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let ne;if(p===0)ne=uh.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}ne=uh.triangulateShape(e,t)}let re=ne.length,ie=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<re;e++){let n=ne[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<re;e++){let t=ne[e];se(t[2],t[1],t[0])}for(let e=0;e<re;e++){let t=ne[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){N(e),N(t),N(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){N(e),N(t),N(a),N(t),N(i),N(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function N(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return hh(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ep[i.type]().fromJSON(i)),new e(r,t.options)}},mh={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function hh(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var gh=class e extends ap{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},_h=class e extends nl{constructor(e=[new U(0,-.5),new U(.5,0),new U(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new W,d=new U,f=new W,p=new W,m=new W,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new hc(a,3)),this.setAttribute(`uv`,new hc(o,2)),this.setAttribute(`normal`,new hc(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},vh=class e extends nl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hc(p,3)),this.setAttribute(`normal`,new hc(m,3)),this.setAttribute(`uv`,new hc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},yh=class e extends nl{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new W,p=new U;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new hc(s,3)),this.setAttribute(`normal`,new hc(c,3)),this.setAttribute(`uv`,new hc(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},bh=class e extends nl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new hc(p,3)),this.setAttribute(`normal`,new hc(m,3)),this.setAttribute(`uv`,new hc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},xh=class e extends nl{constructor(e=new wp(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new W,s=new W,c=new U,l=new W,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new hc(u,3)),this.setAttribute(`normal`,new hc(d,3)),this.setAttribute(`uv`,new hc(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ep[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}},Sh=class extends fl{constructor(e){super(),this.isShadowMaterial=!0,this.type=`ShadowMaterial`,this.color=new J(0),this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.fog=e.fog,this}};function Ch(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Th(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Th(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function wh(e){let t={};for(let n=0;n<e.length;n++){let r=Ch(e[n]);for(let e in r)t[e]=r[e]}return t}function Th(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Eh(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function eg(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var tg={clone:Ch,merge:wh},ng=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ig=class extends fl{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ng,this.fragmentShader=rg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ch(e.uniforms),this.uniformsGroups=Eh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ga().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ag=class extends ig{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},og=class extends fl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ro,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},sg=class extends og{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new J(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new J(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new J(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return fi(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){fi(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},cg=class extends fl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=wr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},lg=class extends fl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ug(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function dg(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function fg(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function pg(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function mg(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var hg=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gg=class extends hg{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:br,endingEnd:br}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case xr:i=e,o=2*t-n;break;case Sr:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case xr:a=e,s=2*n-t;break;case Sr:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_g=class extends hg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vg=class extends hg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yg=class extends hg{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sg(n,t,g,y,r);i[p]=bg(x,o,_,b,m)}return i}};function bg(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xg(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sg(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bg(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xg(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cg=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ug(t,this.TimeBufferType),this.values=ug(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ug(e.times,Array),values:ug(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),dg(e.settings)&&(n.settings={inTangents:ug(e.settings.inTangents,Array),outTangents:ug(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _g(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gg(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yg(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case gr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case vr:t=this.InterpolantFactoryMethodSmooth;break;case yr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return gr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return vr;case this.InterpolantFactoryMethodBezier:return yr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;dg(this.settings)&&(wg(this.settings.inTangents,e),wg(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;dg(this.settings)&&(Tg(this.settings.inTangents,e),Tg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&oi(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===vr,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,dg(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cg.prototype.ValueTypeName=``,Cg.prototype.TimeBufferType=Float32Array,Cg.prototype.ValueBufferType=Float32Array,Cg.prototype.DefaultInterpolation=_r;var Eg=class extends Cg{constructor(e,t,n){super(e,t,n)}};Eg.prototype.ValueTypeName=`bool`,Eg.prototype.ValueBufferType=Array,Eg.prototype.DefaultInterpolation=gr,Eg.prototype.InterpolantFactoryMethodLinear=void 0,Eg.prototype.InterpolantFactoryMethodSmooth=void 0;var e_=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}};e_.prototype.ValueTypeName=`color`;var t_=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}};t_.prototype.ValueTypeName=`number`;var n_=class extends hg{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ea.slerpFlat(i,0,a,c-o,a,c,s);return i}},r_=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new n_(this.times,this.values,this.getValueSize(),e)}};r_.prototype.ValueTypeName=`quaternion`,r_.prototype.InterpolantFactoryMethodSmooth=void 0;var i_=class extends Cg{constructor(e,t,n){super(e,t,n)}};i_.prototype.ValueTypeName=`string`,i_.prototype.ValueBufferType=Array,i_.prototype.DefaultInterpolation=gr,i_.prototype.InterpolantFactoryMethodLinear=void 0,i_.prototype.InterpolantFactoryMethodSmooth=void 0;var a_=class extends Cg{constructor(e,t,n,r){super(e,t,n,r)}};a_.prototype.ValueTypeName=`vector`;var o_=class{constructor(e=``,t=-1,n=[],r=Cr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=bi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(c_(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Cg.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=fg(o);o=pg(o,1,c),s=pg(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new t_(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function s_(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return t_;case`vector`:case`vector2`:case`vector3`:case`vector4`:return a_;case`color`:return e_;case`quaternion`:return r_;case`bool`:case`boolean`:return Eg;case`string`:return i_}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function c_(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=s_(e.type),n;if(e.times===void 0){let t=[],n=[];mg(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),dg(e.settings)&&(n.settings={inTangents:ug(e.settings.inTangents,Float32Array),outTangents:ug(e.settings.outTangents,Float32Array)}),n}var l_={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(u_(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!u_(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function u_(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var d_=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},f_=class{constructor(e){this.manager=e===void 0?d_:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};f_.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var p_={},m_=class extends Error{constructor(e,t){super(e),this.response=t}},h_=class extends f_{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=l_.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(p_[e]!==void 0){p_[e].push({onLoad:t,onProgress:n,onError:r});return}p_[e]=[],p_[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&z(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=p_[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new m_(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{l_.add(`file:${e}`,t);let n=p_[e];delete p_[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=p_[e];if(n===void 0)throw this.manager.itemError(e),t;delete p_[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},g_=new WeakMap,__=class extends f_{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=l_.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=g_.get(a);e===void 0&&(e=[],g_.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=si(`img`);function s(){l(),t&&t(this);let n=g_.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}g_.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),l_.remove(`image:${e}`);let n=g_.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}g_.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),l_.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},v_=class extends f_{constructor(e){super(e)}load(e,t,n,r){let i=new ha,a=new __(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},y_=class extends Co{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},b_=new q,x_=new W,S_=new W,C_=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=ut,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ef,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new ga(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;x_.setFromMatrixPosition(e.matrixWorld),t.position.copy(x_),S_.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(S_),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){b_.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(b_,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(b_)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},w_=new W,T_=new ea,E_=new W,e1=class extends Co{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=ii,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(w_,T_,E_),E_.x===1&&E_.y===1&&E_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(w_,T_,E_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(w_,T_,E_),E_.x===1&&E_.y===1&&E_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(w_,T_,E_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},t1=new W,n1=new U,r1=new U,i1=class extends e1{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=yi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(vi*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yi*2*Math.atan(Math.tan(vi*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){t1.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(t1.x,t1.y).multiplyScalar(-e/t1.z),t1.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(t1.x,t1.y).multiplyScalar(-e/t1.z)}getViewSize(e,t){return this.getViewBounds(e,n1,r1),t.subVectors(r1,n1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(vi*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},a1=class extends C_{constructor(){super(new i1(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=yi*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},o1=class extends y_{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Co.DEFAULT_UP),this.updateMatrix(),this.target=new Co,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new a1}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},s1=class extends C_{constructor(){super(new i1(90,1,.5,500)),this.isPointLightShadow=!0}},c1=class extends y_{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new s1}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},l1=class extends e1{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},u1=class extends C_{constructor(){super(new l1(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},d1=class extends y_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Co.DEFAULT_UP),this.updateMatrix(),this.target=new Co,this.shadow=new u1}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},f1=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},p1=new WeakMap,m1=class extends f_{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&z(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&z(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=l_.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{p1.has(a)===!0?(r&&r(p1.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return l_.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),p1.set(s,t),l_.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});l_.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},h1=-90,g1=1,_1=class extends Co{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new i1(h1,g1,e,t);r.layers=this.layers,this.add(r);let i=new i1(h1,g1,e,t);i.layers=this.layers,this.add(i);let a=new i1(h1,g1,e,t);a.layers=this.layers,this.add(a);let o=new i1(h1,g1,e,t);o.layers=this.layers,this.add(o);let s=new i1(h1,g1,e,t);s.layers=this.layers,this.add(s);let c=new i1(h1,g1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},v1=class extends i1{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},y1=RegExp(`[\\[\\]\\.:\\/]`,`g`),b1=`[^\\[\\]\\.:\\/]`,x1=`((?:WC+[\\/:])*)`.replace(`WC`,b1),S1=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,b1),C1=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,b1),w1=RegExp(`^`+x1+`([^\\[\\]:\\/]+)?`+S1+C1+`$`),T1=[`material`,`materials`,`bones`,`map`],E1=[`__proto__`,`constructor`,`prototype`],e0=class{constructor(e,t,n){let r=n||t0.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},t0=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(y1,``)}static parseTrackName(e){let t=w1.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);T1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(E1.includes(r)||E1.includes(n.objectIndex)||E1.includes(i)||E1.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};t0.Composite=e0,t0.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},t0.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},t0.prototype.GetterByBindingType=[t0.prototype._getValue_direct,t0.prototype._getValue_array,t0.prototype._getValue_arrayElement,t0.prototype._getValue_toArray],t0.prototype.SetterByBindingTypeAndVersioning=[[t0.prototype._setValue_direct,t0.prototype._setValue_direct_setNeedsUpdate,t0.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[t0.prototype._setValue_array,t0.prototype._setValue_array_setNeedsUpdate,t0.prototype._setValue_array_setMatrixWorldNeedsUpdate],[t0.prototype._setValue_arrayElement,t0.prototype._setValue_arrayElement_setNeedsUpdate,t0.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[t0.prototype._setValue_fromArray,t0.prototype._setValue_fromArray_setNeedsUpdate,t0.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n0=new q,r0=class{constructor(e,t,n=0,r=1/0){this.ray=new ou(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new io,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return n0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(n0),this}intersectObject(e,t=!0,n=[]){return a0(e,this,n,t),n.sort(i0),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)a0(e[r],this,n,t);return n.sort(i0),n}};function i0(e,t){return e.distance-t.distance}function a0(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)a0(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var o0=new W,s0=new W,c0=new W,l0=new W,u0=new W,d0=new W,f0=new W,p0=class{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){o0.subVectors(e,this.start),s0.subVectors(this.end,this.start);let n=s0.dot(s0);if(n===0)return 0;let r=s0.dot(o0)/n;return t&&(r=V(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=d0,n=f0){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;c0.subVectors(c,o),l0.subVectors(l,s),u0.subVectors(o,s);let u=c0.dot(c0),d=l0.dot(l0),f=l0.dot(u0);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=V(a,0,1);else{let e=c0.dot(u0);if(d<=r)a=0,i=V(-e/u,0,1);else{let t=c0.dot(l0),n=u*d-t*t;i=n===0?0:V((t*f-e*d)/n,0,1),(a=(t*i+f)/d)<0?(a=0,i=V(-e/u,0,1)):a>1&&(a=1,i=V((t-e)/u,0,1))}}return t.copy(o).addScaledVector(c0,i),n.copy(s).addScaledVector(l0,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function m0(e,t,n,r){let i=h0(r);switch(n){case Ct:return e*t;case tn:case nn:return e*t/i.components*i.byteLength;case rn:case an:return e*t*2/i.components*i.byteLength;case wt:return e*t*3/i.components*i.byteLength;case Tt:case on:return e*t*4/i.components*i.byteLength;case sn:case cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ln:case un:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fn:case mn:return Math.max(e,16)*Math.max(t,8)/4;case dn:case pn:return Math.max(e,8)*Math.max(t,8)/2;case hn:case gn:case vn:case yn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _n:case bn:case xn:case Sn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Cn:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case wn:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Tn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case En:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case er:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case tr:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case nr:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case rr:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case ir:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ar:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case or:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case sr:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case cr:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case lr:case ur:case dr:return Math.ceil(e/4)*Math.ceil(t/4)*16;case fr:case pr:return Math.ceil(e/4)*Math.ceil(t/4)*8;case mr:case hr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function h0(e){switch(e){case ut:case dt:return{byteLength:1,components:1};case pt:case ft:case _t:return{byteLength:2,components:1};case vt:case yt:return{byteLength:2,components:4};case ht:case mt:case gt:return{byteLength:4,components:1};case xt:case St:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function g0(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function _0(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var X={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},v0=class extends va{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Tf(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new rp(5,5,5),i=new ig({name:`CubemapFromEquirect`,uniforms:Ch(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Y(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=st),new _1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},y0=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new _1(1,10,null),this._boxMesh=new Y(new rp(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=C0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=S0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=C0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=S0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function b0(e,t,n){return new v0(e,{minFilter:lt,generateMipmaps:t,type:_t,colorSpace:Er,depthBuffer:n})}function x0(e,t,n){return new ig({name:e,uniforms:t,vertexShader:X.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function S0(e){return x0(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function C0(e){return x0(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w0=256,T0=256,E0=512,ev=class{constructor(e){this._cubeMapGenerator=new y0(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Ci(6/i),16),w0),o=Math.min(2*a,T0),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=b0(a,!1,!1),n.texture.minFilter=st);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=tv());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ci(n),T0),E0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=b0(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function tv(){return x0(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Z={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},nv={basic:{uniforms:wh([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.fog]),vertexShader:X.meshbasic_vert,fragmentShader:X.meshbasic_frag},lambert:{uniforms:wh([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:X.meshlambert_vert,fragmentShader:X.meshlambert_frag},phong:{uniforms:wh([Z.common,Z.specularmap,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,Z.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:X.meshphong_vert,fragmentShader:X.meshphong_frag},standard:{uniforms:wh([Z.common,Z.envmap,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.roughnessmap,Z.metalnessmap,Z.fog,Z.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag},toon:{uniforms:wh([Z.common,Z.aomap,Z.lightmap,Z.emissivemap,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.gradientmap,Z.fog,Z.lights,{emissive:{value:new J(0)}}]),vertexShader:X.meshtoon_vert,fragmentShader:X.meshtoon_frag},matcap:{uniforms:wh([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,Z.fog,{matcap:{value:null}}]),vertexShader:X.meshmatcap_vert,fragmentShader:X.meshmatcap_frag},points:{uniforms:wh([Z.points,Z.fog]),vertexShader:X.points_vert,fragmentShader:X.points_frag},dashed:{uniforms:wh([Z.common,Z.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:X.linedashed_vert,fragmentShader:X.linedashed_frag},depth:{uniforms:wh([Z.common,Z.displacementmap]),vertexShader:X.depth_vert,fragmentShader:X.depth_frag},normal:{uniforms:wh([Z.common,Z.bumpmap,Z.normalmap,Z.displacementmap,{opacity:{value:1}}]),vertexShader:X.meshnormal_vert,fragmentShader:X.meshnormal_frag},sprite:{uniforms:wh([Z.sprite,Z.fog]),vertexShader:X.sprite_vert,fragmentShader:X.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:X.background_vert,fragmentShader:X.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:X.backgroundCube_vert,fragmentShader:X.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:X.cube_vert,fragmentShader:X.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:X.equirect_vert,fragmentShader:X.equirect_frag},distance:{uniforms:wh([Z.common,Z.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:X.distance_vert,fragmentShader:X.distance_frag},shadow:{uniforms:wh([Z.lights,Z.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:X.shadow_vert,fragmentShader:X.shadow_frag}};nv.physical={uniforms:wh([nv.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:X.meshphysical_vert,fragmentShader:X.meshphysical_frag};var rv={r:0,b:0,g:0},iv=new q,av=new G;av.set(-1,0,0,0,1,0,0,0,1);function ov(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new ev(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(rv,eg(e)),n.buffers.color.setClear(rv.r,rv.g,rv.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new Y(new rp(1,1,1),new ig({name:`BackgroundCubeMaterial`,uniforms:Ch(nv.backgroundCube.uniforms),vertexShader:nv.backgroundCube.vertexShader,fragmentShader:nv.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(av),l.material.toneMapped=K.getTransfer(i.colorSpace)!==ti,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Y(new vh(2,2),new ig({name:`BackgroundMaterial`,uniforms:Ch(nv.background.uniforms),vertexShader:nv.background.vertexShader,fragmentShader:nv.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==ti,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function sv(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function cv(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function lv(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function uv(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ul,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var dv=256,fv=3,pv=20,mv=256,hv=16,gv=3,_v=new W,vv=new J,yv=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new y0(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=_v}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(vv));let h=new _1(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(dv,Ci(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?dv:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=b0(e,!1,!1),n=Math.log2(e)-fv;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=b0(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bv(),this._integrationMaterial=xv());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/hv);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-gv)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(mv*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sv());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function bv(){return x0(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mv}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xv(){return x0(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:hv}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sv(){return x0(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${pv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Cv(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new v0(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new yv(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new yv(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wv(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&fi(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tv(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?mc:pc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function Ev(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function ey(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function ty(e,t,n){let r=new WeakMap,i=new ga;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ya(h,p,m,u);g.type=gt,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function ny(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var ry={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function iy(e,t,n,r,i,a){let o=new va(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new nl;u.setAttribute(`position`,new hc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new hc([0,2,0,0,2,0],2));let d=new ag({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Y(u,d),p=new l1(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new va(t,n,{type:_t,depthBuffer:!1,stencilBuffer:!1}),c=new va(t,n,{type:_t,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ep(t,n),a===!0&&(l.format=en,l.type=bt)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=ry[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var ay=new ha,oy=new ep(1,1),sy=new tp(1),cy=new ya,ly=new ba,uy=new Tf,dy=[],fy=[],py=new Float32Array(16),my=new Float32Array(9),hy=new Float32Array(4);function gy(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=dy[i];if(a===void 0&&(a=new Float32Array(i),dy[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function _y(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function vy(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function yy(e,t){let n=fy[t];n===void 0&&(n=new Int32Array(t),fy[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function by(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function xy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_y(n,t))return;e.uniform2fv(this.addr,t),vy(n,t)}}function Sy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_y(n,t))return;e.uniform3fv(this.addr,t),vy(n,t)}}function Cy(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_y(n,t))return;e.uniform4fv(this.addr,t),vy(n,t)}}function wy(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_y(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),vy(n,t)}else{if(_y(n,r))return;hy.set(r),e.uniformMatrix2fv(this.addr,!1,hy),vy(n,r)}}function Ty(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_y(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),vy(n,t)}else{if(_y(n,r))return;my.set(r),e.uniformMatrix3fv(this.addr,!1,my),vy(n,r)}}function Ey(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(_y(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),vy(n,t)}else{if(_y(n,r))return;py.set(r),e.uniformMatrix4fv(this.addr,!1,py),vy(n,r)}}function e2(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function t2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_y(n,t))return;e.uniform2iv(this.addr,t),vy(n,t)}}function n2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_y(n,t))return;e.uniform3iv(this.addr,t),vy(n,t)}}function r2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_y(n,t))return;e.uniform4iv(this.addr,t),vy(n,t)}}function i2(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function a2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_y(n,t))return;e.uniform2uiv(this.addr,t),vy(n,t)}}function o2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_y(n,t))return;e.uniform3uiv(this.addr,t),vy(n,t)}}function s2(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_y(n,t))return;e.uniform4uiv(this.addr,t),vy(n,t)}}function c2(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function l2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?c2(oy):ay,n.setTexture2D(t||a,i)}function u2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||ly,i)}function d2(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?c2(sy):uy,n.setTextureCube(t||a,i)}function f2(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||cy,i)}function p2(e){switch(e){case 5126:return by;case 35664:return xy;case 35665:return Sy;case 35666:return Cy;case 35674:return wy;case 35675:return Ty;case 35676:return Ey;case 5124:case 35670:return e2;case 35667:case 35671:return t2;case 35668:case 35672:return n2;case 35669:case 35673:return r2;case 5125:return i2;case 36294:return a2;case 36295:return o2;case 36296:return s2;case 35678:case 36198:case 36298:case 36306:case 35682:return l2;case 35679:case 36299:case 36307:return u2;case 35680:case 36300:case 36308:case 36293:return d2;case 36289:case 36303:case 36311:case 36292:return f2}}function m2(e,t){e.uniform1fv(this.addr,t)}function h2(e,t){let n=gy(t,this.size,2);e.uniform2fv(this.addr,n)}function g2(e,t){let n=gy(t,this.size,3);e.uniform3fv(this.addr,n)}function _2(e,t){let n=gy(t,this.size,4);e.uniform4fv(this.addr,n)}function v2(e,t){let n=gy(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function y2(e,t){let n=gy(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function b2(e,t){let n=gy(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function x2(e,t){e.uniform1iv(this.addr,t)}function S2(e,t){e.uniform2iv(this.addr,t)}function C2(e,t){e.uniform3iv(this.addr,t)}function w2(e,t){e.uniform4iv(this.addr,t)}function T2(e,t){e.uniform1uiv(this.addr,t)}function E2(e,t){e.uniform2uiv(this.addr,t)}function e4(e,t){e.uniform3uiv(this.addr,t)}function t4(e,t){e.uniform4uiv(this.addr,t)}function n4(e,t,n){let r=this.cache,i=t.length,a=yy(n,i),o;_y(r,a)||(e.uniform1iv(this.addr,a),vy(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?c2(oy):ay;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function r4(e,t,n){let r=this.cache,i=t.length,a=yy(n,i);_y(r,a)||(e.uniform1iv(this.addr,a),vy(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||ly,a[e])}function i4(e,t,n){let r=this.cache,i=t.length,a=yy(n,i),o;_y(r,a)||(e.uniform1iv(this.addr,a),vy(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?c2(sy):uy;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function a4(e,t,n){let r=this.cache,i=t.length,a=yy(n,i);_y(r,a)||(e.uniform1iv(this.addr,a),vy(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||cy,a[e])}function o4(e){switch(e){case 5126:return m2;case 35664:return h2;case 35665:return g2;case 35666:return _2;case 35674:return v2;case 35675:return y2;case 35676:return b2;case 5124:case 35670:return x2;case 35667:case 35671:return S2;case 35668:case 35672:return C2;case 35669:case 35673:return w2;case 5125:return T2;case 36294:return E2;case 36295:return e4;case 36296:return t4;case 35678:case 36198:case 36298:case 36306:case 35682:return n4;case 35679:case 36299:case 36307:return r4;case 35680:case 36300:case 36308:case 36293:return i4;case 36289:case 36303:case 36311:case 36292:return a4}}var s4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=p2(t.type)}},c4=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=o4(t.type)}},l4=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},u4=/(\w+)(\])?(\[|\.)?/g;function d4(e,t){e.seq.push(t),e.map[t.id]=t}function f4(e,t,n){let r=e.name,i=r.length;for(u4.lastIndex=0;;){let a=u4.exec(r),o=u4.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){d4(n,l===void 0?new s4(s,e,t):new c4(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new l4(s),d4(n,e)),n=e}}}var p4=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);f4(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function m4(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var h4=37297,g4=0;function _4(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var v4=new G;function y4(e){K._getMatrix(v4,K.workingColorSpace,e);let t=`mat3( ${v4.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case ei:return[t,`LinearTransferOETF`];case ti:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function b4(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+_4(e.getShaderSource(t),r)}return i}var x4={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},S4=new W;function C4(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function w4(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function T4(e){return e!==``}function E4(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e3(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t3=/^[ \t]*#include +<([\w\d./]+)>/gm;function n3(e){return e.replace(t3,r3)}function r3(e,t){let n=X[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return n3(n)}var i3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a3(e){return e.replace(i3,o3)}function o3(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function s3(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var c3={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},l3={302:`ENVMAP_MODE_REFRACTION`},u3={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function d3(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return c3[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=function(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:l3[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}(n),d=function(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:u3[e.combine]||`ENVMAP_BLENDING_NONE`}(n),f=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(T4).join(`
`)}(n),p=C4(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T4).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(T4).join(`
`)).length>0&&(g+=`
`)):(h=[s3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(T4).join(`
`),g=[s3(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:X.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=x4[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,X.colorspace_pars_fragment,function(e,t){let n=y4(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(K.getLuminanceCoefficients(S4),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${S4.x.toFixed(4)}, ${S4.y.toFixed(4)}, ${S4.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(T4).join(`
`)),o=n3(o),o=E4(o,n),o=e3(o,n),s=n3(s),s=E4(s,n),s=e3(s,n),o=a3(o),s=a3(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=m4(i,i.VERTEX_SHADER,v),x=m4(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=b4(i,b,`vertex`),n=b4(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new p4(i,m),w=w4(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,h4)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=g4++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var f3=0,p3=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new m3(e),t.set(e,n)),n}},m3=class{constructor(e){this.id=f3++,this.code=e,this.usedTimes=0}};function h3(e,t,n,r,i,a){let o=new io,s=new p3,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`);let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0,E,D,O,k;if(_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3),x){let e=nv[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!b,ie=re&&b.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,N=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,P=i.clearcoat>0,pe=i.diffuseRoughness>0,me=i.dispersion>0,he=i.retroreflectivity>0,ge=i.iridescence>0,_e=i.sheen>0,ve=i.transmission>0,ye=fe&&!!i.anisotropyMap,be=P&&!!i.clearcoatMap,xe=P&&!!i.clearcoatNormalMap,Se=P&&!!i.clearcoatRoughnessMap,Ce=pe&&!!i.diffuseRoughnessMap,F=ge&&!!i.iridescenceMap,we=ge&&!!i.iridescenceThicknessMap,Te=_e&&!!i.sheenColorMap,Ee=_e&&!!i.sheenRoughnessMap,I=!!i.specularMap,et=!!i.specularColorMap,L=!!i.specularIntensityMap,R=ve&&!!i.transmissionMap,tt=ve&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,st=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(st=e.toneMapping);let ct=ie?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,lt={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:ie,envMapMaxLod:ie?ct.length-1:null,envMapSize:ie?ct[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:N,emissiveMap:le,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&function(e){return e===1030||e===37490||e===36285}(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:P,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,diffuseRoughness:pe,diffuseRoughnessMap:Ce,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:F,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:I,specularColorMap:et,specularIntensityMap:L,transmission:ve,transmissionMap:R,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:N&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:ye&&p(i.anisotropyMap.channel),clearcoatMapUv:be&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:xe&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:F&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:I&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:L&&p(i.specularIntensityMap.channel),transmissionMapUv:R&&p(i.transmissionMap.channel),thicknessMapUv:tt&&p(i.thicknessMap.channel),alphaMapUv:rt&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(ce||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||rt),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:st,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return lt.vertexUv1s=c.has(1),lt.vertexUv2s=c.has(2),lt.vertexUv3s=c.has(3),c.clear(),lt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=nv[t];n=tg.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new d3(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function g3(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function _3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function v3(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function y3(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||_3),r.length>1&&r.sort(t||v3),i.length>1&&i.sort(t||v3)}}}function b3(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new y3,e.set(t,[i])):n>=r.length?(i=new y3,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function x3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new J};break;case`SpotLight`:n={position:new W,direction:new W,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function S3(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var C3=0;function w3(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function T3(e){let t=new x3,n=S3(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(w3);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Z.LTC_FLOAT_1,r.rectAreaLTC2=Z.LTC_FLOAT_2):(r.rectAreaLTC1=Z.LTC_HALF_1,r.rectAreaLTC2=Z.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=C3++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function E3(e){let t=new T3(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function e6(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new E3(e),t.set(n,[a])):r>=i.length?(a=new E3(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var t6=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,n6=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,r6=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],i6=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],a6=new q,o6=new W,s6=new W;function c6(e,t,n){let r=new ef,i=new U,a=new U,o=new ga,s=new cg,c=new lg,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ig({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:t6,fragmentShader:n6}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new nl;m.setAttribute(`position`,new fc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Y(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new va(i.x,i.y,{format:rn,type:_t,minFilter:st,magFilter:st,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new ep(i.x,i.y,gt),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Et,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=it,d.map.depthTexture.magFilter=it}else l.isPointLight?(d.map=new v0(i.x),d.map.depthTexture=new tp(i.x,ht)):(d.map=new va(i.x,i.y),d.map.depthTexture=new ep(i.x,i.y,ht)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Et,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=st,d.map.depthTexture.magFilter=st):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=it,d.map.depthTexture.magFilter=it);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),o6.setFromMatrixPosition(l.matrixWorld),e.position.copy(o6),s6.copy(e.position),s6.add(r6[t]),e.up.copy(i6[t]),e.lookAt(s6),e.updateMatrixWorld(),n.makeTranslation(-o6.x,-o6.y,-o6.z),a6.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(a6,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new va(i.x,i.y,{format:rn,type:_t}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function l6(e,t){let n=new function(){let t=!1,n=new ga,r=null,i=new ga(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):N(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=mi[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):N(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new ga().fromArray(ne),ae=new ga().fromArray(re);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),P(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function N(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};le[103]=e.MIN,le[104]=e.MAX;let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(N(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(le[n],le[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function P(t){t===0?N(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):N(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:N,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?N(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):N(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:P,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):N(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=te[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))},viewport:function(t){ae.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ae.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,te={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ie.set(0,0,e.canvas.width,e.canvas.height),ae.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function u6(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):si(`canvas`)}function v(e,t,n){let r=1,i=be(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ei:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function ne(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{de(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ie(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?fe(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ae={[tt]:e.REPEAT,[nt]:e.CLAMP_TO_EDGE,[rt]:e.MIRRORED_REPEAT},oe={[it]:e.NEAREST,[at]:e.NEAREST_MIPMAP_NEAREST,[ot]:e.NEAREST_MIPMAP_LINEAR,[st]:e.LINEAR,[ct]:e.LINEAR_MIPMAP_NEAREST,[lt]:e.LINEAR_MIPMAP_LINEAR},se={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ce(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&fi(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=it,s=s!==1003&&s!==1006&&a.mipmaps.length>0?at:it),e.texParameteri(n,e.TEXTURE_WRAP_S,ae[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ae[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ae[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,oe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,oe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,se[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function N(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=ne(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function le(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ue(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=le(n.start,r.width,4),c=le(t.start,r.width,4);n.start<=i+1&&a===c&&le(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function de(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=N(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ye(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);ce(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===en,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&ue(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=m0(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=m0(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=be(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=be(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function fe(t,o,s){if(o.image.length!==6)return;let c=N(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ye(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(ce(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===en,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=be(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function P(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,_e(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function pe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);ve(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,_e(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,_e(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function me(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ie(i.depthTexture,0):re(i.depthTexture,0);let u=c.__webglTexture,d=_e(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ve(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function he(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)me(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?me(i.__webglFramebuffer[0],t,0):me(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),pe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),pe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let ge=[];function _e(e){return Math.min(i.maxSamples,e.samples)}function ve(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ye(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function be(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?de(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ie,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&P(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&he(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ve(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=_e(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),pe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ce(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)P(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ce(c,a),P(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ce(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)P(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else P(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&he(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ve(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(ge.length=0,ge.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&ge.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,ge))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=P,this.useMultisampledRTT=ve,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function d6(e,t){return{convert:function(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var f6=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p6=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,m6=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new np(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ig({vertexShader:f6,fragmentShader:p6,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Y(new vh(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},h6=class extends hi{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new m6,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new i1;T.viewport=new ga;let E=new i1;E.viewport=new ga;let D=[T,E],O=new v1,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Eo,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Eo,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Eo,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?en:Et,a=_.stencil?bt:ht);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new va(d.textureWidth,d.textureHeight,{format:Tt,type:ut,depthTexture:new ep(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new va(f.framebufferWidth,f.framebufferHeight,{format:Tt,type:ut,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),ne(e,O,i)};function ne(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=yi*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let re=null,ie=new g0;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new i1,o.layers.enable(n),o.viewport=new ga,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new np,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}re&&re(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){re=e},this.dispose=function(){}}},g6=new q,_6=new G;_6.set(-1,0,0,0,1,0,0,0,1);function v6(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(g6.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(_6),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,eg(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function y6(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var b6=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),x6=null;function S6(){return x6===null&&(x6=new dd(b6,16,16,rn,_t),x6.name=`DFG_LUT`,x6.minFilter=st,x6.magFilter=st,x6.wrapS=nt,x6.wrapT=nt,x6.generateMipmaps=!1,x6.needsUpdate=!0),x6}var C6=class{constructor(e={}){let{canvas:t=ci(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ut}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([on,an,nn]),g=new Set([ut,ht,pt,bt,vt,yt]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=Tr;let j=0,ee=0,M=null,te=-1,ne=null,re=new ga,ie=new ga,ae=null,oe=new J(0),se=0,ce=t.width,N=t.height,le=1,ue=null,de=null,fe=new ga(0,0,ce,N),P=new ga(0,0,ce,N),pe=!1,me=new ef,he=new nf,ge=!1,_e=!1,ve=new q,ye=new W,be=new ga,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Se=!1;function Ce(){return M===null?le:1}let F=n;function we(e,n){return t.getContext(e,n)}let Te,Ee,I,et,L,R,tt,nt,rt,it,at,ot,st,ct,dt,ft,mt,gt,xt,St,Ct,wt,Tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,tn,!1),t.addEventListener(`webglcontextrestored`,rn,!1),t.addEventListener(`webglcontextcreationerror`,sn,!1),F===null){let t=`webgl2`;if((F=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Et()}catch(e){throw t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),B(`WebGLRenderer: `+e.message),e}function Et(){Te=new wv(F),Te.init(),Ct=new d6(F,Te),Ee=new lv(F,Te,e,Ct),I=new l6(F,Te),Ee.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),O=F.createFramebuffer(),k=F.createFramebuffer(),A=F.createFramebuffer(),et=new ey(F),L=new g3,R=new u6(F,Te,I,L,Ee,Ct,et),tt=new Cv(T),nt=new _0(F),wt=new sv(F,nt),rt=new Tv(F,nt,et,wt),it=new ny(F,rt,nt,wt,et),gt=new ty(F,Ee,R),dt=new uv(L),at=new h3(T,tt,Te,Ee,wt,dt),ot=new v6(T,L),st=new b3,ct=new e6(Te),mt=new ov(T,tt,I,it,p,s),ft=new c6(T,it,Ee),Tt=new y6(F,et,Ee,I),xt=new cv(F,Te,et),St=new Ev(F,Te,et),et.programs=at.programs,T.capabilities=Ee,T.extensions=Te,T.properties=L,T.renderLists=st,T.shadowMap=ft,T.state=I,T.info=et}m!==1009&&(w=new iy(m,t.width,t.height,o,r,i));let en=new h6(T,F);this.xr=en,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Te.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return le},this.setPixelRatio=function(e){e!==void 0&&e!==le&&(le=e,this.setSize(ce,N,!1))},this.getSize=function(e){return e.set(ce,N)},this.setSize=function(e,n,r=!0){en.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ce=e,N=n,t.width=Math.floor(e*le),t.height=Math.floor(n*le),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ce*le,N*le).floor()},this.setDrawingBufferSize=function(e,n,r){ce=e,N=n,le=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(re)},this.getViewport=function(e){return e.copy(fe)},this.setViewport=function(e,t,n,r){e.isVector4?fe.set(e.x,e.y,e.z,e.w):fe.set(e,t,n,r),I.viewport(re.copy(fe).multiplyScalar(Ce()).round())},this.getScissor=function(e){return e.copy(P)},this.setScissor=function(e,t,n,r){e.isVector4?P.set(e.x,e.y,e.z,e.w):P.set(e,t,n,r),I.scissor(ie.copy(P).multiplyScalar(Ce()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(e){I.setScissorTest(pe=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(mt.getClearColor())},this.setClearColor=function(){mt.setClearColor(...arguments)},this.getClearAlpha=function(){return mt.getClearAlpha()},this.setClearAlpha=function(){mt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=mt.getClearColor(),r=mt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,rn,!1),t.removeEventListener(`webglcontextcreationerror`,sn,!1),w!==null&&w.dispose(),mt.dispose(),st.dispose(),ct.dispose(),R.dispose(),L.dispose(),tt.dispose(),it.dispose(),rt.dispose(),wt.dispose(),Tt.dispose(),at.dispose(),en.dispose(),en.removeEventListener(`sessionstart`,dn),en.removeEventListener(`sessionend`,fn),pn.stop()};function tn(e){e.preventDefault(),ui(`WebGLRenderer: Context Lost.`),E=!0}function rn(){ui(`WebGLRenderer: Context Restored.`),E=!1;let e=et.autoReset,t=ft.enabled,n=ft.autoUpdate,r=ft.needsUpdate,i=ft.type;Et(),et.autoReset=e,ft.enabled=t,ft.autoUpdate=n,ft.needsUpdate=r,ft.type=i}function sn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cn(e){let t=e.target;t.removeEventListener(`dispose`,cn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){at.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&at.releaseShaderCache(e)})(e),L.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=xe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=wn(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=rt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;wt.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=nt.get(c),(g=St).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*Ce()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*Ce()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(Te.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?nt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ln(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),ge===!0&&dt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bn(e,t,r),e.side=0,e.needsUpdate=!0,bn(e,t,r),e.side=2):bn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=ct.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),_e=this.localClippingEnabled,(ge=dt.init(this.clippingPlanes,_e))===!0&&dt.setGlobalState(this.clippingPlanes,t),D!==null&&ft.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ln(o,n,t,e),r.add(o)}else ln(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Te.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let un=null;function dn(){pn.stop()}function fn(){pn.start()}let pn=new g0;pn.setAnimationLoop(function(e){un&&un(e)}),typeof self<`u`&&pn.setContext(self),this.setAnimationLoop=function(e){un=e,en.setAnimationLoop(e),e===null?pn.stop():pn.start()},en.addEventListener(`sessionstart`,dn),en.addEventListener(`sessionend`,fn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=en.enabled===!0&&en.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),en.enabled===!0&&en.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(en.cameraAutoUpdate===!0&&en.updateCamera(t),t=en.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=ct.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),ve.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?he.setFromArrayCamera(t):me.setFromProjectionMatrix(ve,ii,t.reversedDepth),_e=this.localClippingEnabled,ge=dt.init(this.clippingPlanes,_e),b=st.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,en.enabled===!0&&en.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&mn(e,t,-1/0,T.sortObjects)}mn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),(Se=en.enabled===!1||en.isPresenting===!1||en.hasDepthSensing()===!1)&&mt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),ge===!0&&dt.beginShadows();let i=x.state.shadowsArray;if(ft.render(i,e,t),ge===!0&&dt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)gn(n,r,e,i[t]);Se&&mt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];hn(b,e,n,n.viewport)}}else r.length>0&&gn(n,r,e,t),Se&&mt.render(e),hn(b,e,t)}M!==null&&ee===0&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),wt.resetDefaultState(),te=-1,ne=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),ge===!0&&dt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function mn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&be.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ve);let i=it.update(e),a=e.material;a.visible&&b.push(e,i,a,n,be.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?he:me;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=it.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),be.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),be.copy(e.boundingSphere.center)),be.applyMatrix4(e.matrixWorld).applyMatrix4(ve)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,be.z,s,t)}}else a.visible&&b.push(e,i,a,n,be.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)mn(i[e],t,n,r)}function hn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),ge===!0&&dt.setGlobalState(T.clippingPlanes,n),r&&I.viewport(re.copy(r)),i.length>0&&_n(i,t,n),a.length>0&&_n(a,t,n),o.length>0&&_n(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function gn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Te.has(`EXT_color_buffer_half_float`)||Te.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new va(1,1,{generateMipmaps:!0,type:e?_t:ut,minFilter:lt,samples:Math.max(4,Ee.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||re;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(oe),(se=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),Se&&mt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),ge===!0&&dt.setGlobalState(T.clippingPlanes,r),_n(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),Te.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,vn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(oe,se),d!==void 0&&(r.viewport=d),T.toneMapping=u}function _n(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&vn(o,t,n,s,l,c)}}function vn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function yn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function bn(e,t,n){t.isScene!==!0&&(t=xe);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=at.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=at.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=tt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=at.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=at.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=dt.uniform),Cn(e,s),r.needsLights=function(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=yn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function xn(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=bn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=p4.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e,t,n,r,i){t.isScene!==!0&&(t=xe),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=tt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(ge===!0&&(_e===!0||e!==ne)){let t=e===ne&&r.id===te;dt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==dt.numPlanes||v.numIntersection!==dt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===yn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?xn(r,t,i,s,h):bn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(I.useProgram(w.program)&&(k=O=E=!0),r.id!==te&&(te=r.id,O=!0),E||ne!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(F,`projectionMatrix`,e.projectionMatrix),A.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(F,ye.setFromMatrixPosition(e.matrixWorld)),Ee.logarithmicDepthBuffer&&A.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ne!==e&&(ne=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&A.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&A.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&A.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){A.setOptional(F,i,`bindMatrix`),A.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(A.setOptional(F,i,`batchingTexture`),A.setValue(F,`batchingTexture`,i._matricesTexture,R),A.setOptional(F,i,`batchingIdTexture`),A.setValue(F,`batchingIdTexture`,i._indirectTexture,R),A.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&gt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=S6()),O){if(A.setValue(F,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Tn(j,k),a&&r.fog===!0&&ot.refreshFogUniforms(j,a),ot.refreshMaterialUniforms(j,r,le,N,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}p4.upload(F,Sn(v),j,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(p4.upload(F,Sn(v),j,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(F,`center`,i.center),A.setValue(F,`modelViewMatrix`,i.modelViewMatrix),A.setValue(F,`normalMatrix`,i.normalMatrix),A.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Tt.update(n,w),Tt.bind(n,w)}}return w}function Tn(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest,I.viewport(re),I.scissor(ie),I.setScissorTest(ae),te=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,re.copy(e.viewport),ie.copy(e.scissor),ae=e.scissorTest}else re.copy(fe).multiplyScalar(le).round(),ie.copy(P).multiplyScalar(le).round(),ae=pe;if(n!==0&&(r=O),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(re),I.scissor(ie),I.setScissorTest(ae),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=L.get(e.textures[t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}te=-1};function En(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ee.textureFormatReadable(e.format),t.__typeReadable=Ee.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,Ct.convert(c),Ct.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=En(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,Ct.convert(u),Ct.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await pi(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Ct.convert(t.format),_=Ct.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,k),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,I.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},w6=20;function T6(e,t,n,r,i,a){let o=n.span/2/Math.tan(H.degToRad(w6/2)),s=Math.min(r.width,r.height)/n.span,[c,l,u]=n.attitude;t.rotation.set(H.degToRad(c),H.degToRad(l),H.degToRad(u),`XYZ`),t.position.copy(new W(...n.target).applyEuler(t.rotation).negate()),e.position.set(0,0,o),e.near=Math.max(1,o-90),e.far=o+160,e.fov=H.radToDeg(2*Math.atan(a/s/2/o)),e.aspect=i/a,e.setViewOffset(i,a,i/2-(r.x+r.width/2),a/2-(r.y+r.height/2),i,a)}function E6(e,t,n){let r=(e,t)=>e+(t-e)*n;return{attitude:[r(e.attitude[0],t.attitude[0]),r(e.attitude[1],t.attitude[1]),r(e.attitude[2],t.attitude[2])],target:[r(e.target[0],t.target[0]),r(e.target[1],t.target[1]),r(e.target[2],t.target[2])],span:e.span*(t.span/e.span)**n}}var eb=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+m.name+`;`+o.toString()+m.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)}function p(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}function m(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){f(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,u){return l.length>0?p(e,t,n,c[a],s[u]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[u]]),i})}}})();new Int32Array(new Float64Array(1).buffer);function tb(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function nb(e){let t=new Map,n=new Map,r=e.clone();return rb(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function rb(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)rb(e.children[r],t.children[r],n)}var ib=class extends f_{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new ub(e)}),this.register(function(e){return new db(e)}),this.register(function(e){return new fb(e)}),this.register(function(e){return new xb(e)}),this.register(function(e){return new Sb(e)}),this.register(function(e){return new Cb(e)}),this.register(function(e){return new mb(e)}),this.register(function(e){return new hb(e)}),this.register(function(e){return new gb(e)}),this.register(function(e){return new _b(e)}),this.register(function(e){return new lb(e)}),this.register(function(e){return new vb(e)}),this.register(function(e){return new pb(e)}),this.register(function(e){return new bb(e)}),this.register(function(e){return new yb(e)}),this.register(function(e){return new sb(e)}),this.register(function(e){return new wb(e,Q.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new wb(e,Q.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new Tb(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=f1.extractUrlBase(e);a=f1.resolveURL(t,this.path)}else a=f1.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new h_(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===Eb){try{a[Q.KHR_BINARY_GLTF]=new n8(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Q.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new tx(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Q.KHR_MATERIALS_UNLIT:a[t]=new cb;break;case Q.KHR_DRACO_MESH_COMPRESSION:a[t]=new r8(i,this.dracoLoader);break;case Q.KHR_TEXTURE_TRANSFORM:a[t]=new i8;break;case Q.KHR_MESH_QUANTIZATION:a[t]=new a8;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function ab(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function ob(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Q={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},sb=class{constructor(e){this.parser=e,this.name=Q.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new J(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],Er);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new d1(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new c1(s),o.distance=c;break;case`spot`:o=new o1(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),b8(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},cb=class{constructor(){this.name=Q.KHR_MATERIALS_UNLIT}getMaterialType(){return su}extendParams(e,t,n){let r=[];e.color=new J(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],Er),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,Tr))}return Promise.all(r)}},lb=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},ub=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},db=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},fb=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_DISPERSION}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},pb=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},mb=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SHEEN}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new J(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],Er)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,Tr)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},hb=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},gb=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_VOLUME}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new J().setRGB(i[0],i[1],i[2],Er),Promise.all(r)}},_b=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_IOR}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},vb=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_SPECULAR}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new J().setRGB(i[0],i[1],i[2],Er),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,Tr)),Promise.all(r)}},yb=class{constructor(e){this.parser=e,this.name=Q.EXT_MATERIALS_BUMP}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},bb=class{constructor(e){this.parser=e,this.name=Q.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return ob(this.parser,e,this.name)===null?null:sg}extendMaterialParams(e,t){let n=ob(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},xb=class{constructor(e){this.parser=e,this.name=Q.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},Sb=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},Cb=class{constructor(e){this.parser=e,this.name=Q.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},wb=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},Tb=class{constructor(e){this.name=Q.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==l8.TRIANGLES&&e.mode!==l8.TRIANGLE_STRIP&&e.mode!==l8.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new W,a=new ea,s=new W(1,1,1),c=new Cd(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new hd(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new nl,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new hd(t.array,t.itemSize,t.normalized))}Co.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},Eb=`glTF`,e8=12,t8={JSON:0x4e4f534a,BIN:5130562},n8=class{constructor(e){this.name=Q.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,e8),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Eb)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-e8,i=new DataView(e,e8),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===t8.JSON){let r=new Uint8Array(e,e8+a,t);this.content=n.decode(r)}else if(r===t8.BIN){let n=e8+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},r8=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Q.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=m8[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=m8[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=u8[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,Er,n)})})}},i8=class{constructor(){this.name=Q.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},a8=class{constructor(){this.name=Q.KHR_MESH_QUANTIZATION}},o8=class extends hg{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},s8=new ea,c8=class extends o8{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return s8.fromArray(i).normalize().toArray(i),i}},l8={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},u8={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},d8={9728:it,9729:st,9984:at,9985:ct,9986:ot,9987:lt},f8={33071:nt,33648:rt,10497:tt},p8={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},m8={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},h8={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},g8={CUBICSPLINE:void 0,LINEAR:_r,STEP:gr},_8={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function v8(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new og({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function y8(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function b8(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function x8(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function S8(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function C8(e){let t,n=e.extensions&&e.extensions[Q.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+w8(n.attributes):e.indices+`:`+w8(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+w8(e.targets[n]);return t}function w8(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function T8(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function E8(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var ex=new q,tx=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ab,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new v_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new m1(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new h_(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return y8(i,a,r),b8(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Q.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(f1.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=p8[r.type],t=u8[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new fc(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=p8[r.type],o=u8[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new rl(f,u/s),t.cache.add(n,c)),p=new ol(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new fc(f,a,d);if(r.sparse!==void 0){let t=p8.SCALAR,n=u8[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new fc(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=d8[n.magFilter]||1006,t.minFilter=d8[n.minFilter]||1008,t.wrapS=f8[n.wrapS]||1e3,t.wrapT=f8[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ha(e);t.needsUpdate=!0,n(t)}),t.load(f1.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),b8(e,a),e.userData.mimeType=a.mimeType||E8(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Q.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Q.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Q.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new vf,fl.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new rf,fl.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return og}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Q.KHR_MATERIALS_UNLIT]){let e=r[Q.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new J(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],Er),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,Tr)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||_8.OPAQUE;if(l===_8.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===_8.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==su&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==su&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==su){let e=i.emissiveFactor;o.emissive=new J().setRGB(e[0],e[1],e[2],Er)}return i.emissiveTexture!==void 0&&a!==su&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,Tr)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),b8(n,i),t.associations.set(n,{materials:e}),i.extensions&&y8(r,n,i),n})}createUniqueName(e){let t=t0.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Q.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return rx(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=C8(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Q.KHR_DRACO_MESH_COMPRESSION]?i(o):rx(new nl,o,t),o.mode===l8.TRIANGLE_STRIP?e=e.then(e=>tb(e,1)):o.mode===l8.TRIANGLE_FAN&&(e=e.then(e=>tb(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?v8(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===l8.TRIANGLES||u.mode===l8.TRIANGLE_STRIP||u.mode===l8.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new ld(l,f):new Y(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===l8.LINES)d=new gf(l,f);else if(u.mode===l8.LINE_STRIP)d=new ff(l,f);else if(u.mode===l8.LINE_LOOP)d=new _f(l,f);else if(u.mode===l8.POINTS)d=new Cf(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&S8(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),b8(d,i),u.extensions&&y8(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&y8(r,c[0],i),c[0];let l=new wo;i.extensions&&y8(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new i1(H.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new l1(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),b8(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new q;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new md(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new o_(i,void 0,l);return b8(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,ex)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new ud:t.length>1?new wo:t.length===1?t[0]:new Co)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),b8(o,i),i.extensions&&y8(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new wo;n.name&&(i.name=r.createUniqueName(n.name)),b8(i,n),n.extensions&&y8(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(nb(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof fl||e instanceof ha)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(h8[i.path]===h8.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),h8[i.path]){case h8.weights:c=t_;break;case h8.rotation:c=r_;break;case h8.translation:case h8.scale:c=a_;break;default:c=n.itemSize===1?t_:a_}let u=r.interpolation===void 0?_r:g8[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+h8[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=T8(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof r_?c8:o8)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function nx(e,t,n){let r=t.attributes,i=new bs;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=T8(u8[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=T8(u8[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new yc;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function rx(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=m8[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return K.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${K.workingColorSpace}" not supported.`),b8(e,t),nx(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:x8(e,t.targets,n)})}var ix=`
uniform vec4 layerWindow[LAYER_COUNT]; // middle, half size, and size of a pixel, in millimetres
uniform vec4 layerRange[LAYER_COUNT];  // side of the watch that is seen (1 for the dial), lowest point, highest point, strength

/** Corner and size of a map, in the texture. */
vec4 tileOf(int layer) {
  if (layer == 0) return vec4(0.0, 0.0, 0.5, 1.0);
  int i = layer - 1;
  return vec4(0.5 + float(i % 3) / 6.0, float(i / 3) / 3.0, 1.0 / 6.0, 1.0 / 3.0);
}
`,ax=`platine`,ox=6,sx=3,cx=({pivot:e,home:t})=>e.position.clone().sub(t);function lx(e){let t=e.find(({shown:e,pivot:t})=>e&&t.name===ax)??e.find(({shown:e})=>e);return t===void 0?new W:cx(t)}function ux(e){let t=lx(e).z,n=e.filter(({shown:e})=>e).map(e=>cx(e).z-t);return Math.min(Math.max(0,...n),Math.max(0,...n.map(e=>-e)))}function dx(e){let t=lx(e),n=e.map(e=>cx(e).sub(t)),r=fx(n.filter((t,n)=>e[n]?.shown===!0&&t.length()>=ox));return n.map(e=>{let t=1+r.findIndex(t=>t.includes(e));return{index:t,share:t>0?1:Math.min(1,(ox-e.length())/4)}})}function fx(e){for(let t=sx;;t*=1.5){let n=[];for(let r of e){let e=n.filter(e=>e.some(e=>e.distanceTo(r)<t));for(let t of e)n.splice(n.indexOf(t),1);n.push([...e.flat(),r])}if(n.length<10)return n}}async function px(e,t,n,r){let i=t.getRenderTarget();t.setRenderTarget(e);let a=t.compileAsync(n,r);t.setRenderTarget(i),await a}var mx=class{#e;recognizes(e){let t=this.#e;return this.#e=e,e.length===t?.length&&e.every((e,n)=>e===t[n])}},hx={metal:0,varnish:1,ruby:2},gx={polished:0,stripes:1,perlage:2,sunburst:3,circular:4,balance:5,domed:6,guilloche:7,brushed:8,band:9},_x=[.8,.785,.765],vx=[.6,.595,.59],yx=[.98,.74,.4],bx=[.95,.64,.465],xx=[.97,.72,.46],Sx=[.56,.545,.515];function Cx(e,t,n={}){return{kind:hx.metal,finish:gx.polished,base:e,rim:[1,1,1],polish:t,varnish:0,bounce:.2,...n}}function wx(e,t,n,r={}){return{...Cx(e,t),kind:hx.varnish,varnish:n,...r}}var Tx={rhodium:Cx(_x,.045),rhodium_perle:Cx(_x,.06,{finish:gx.perlage}),rhodium_cotes:Cx(_x,.035,{finish:gx.stripes}),acier:Cx(vx,.035),acier_soleil:Cx(vx,.035,{finish:gx.sunburst}),acier_ressort:Cx([.52,.53,.56],.07),acier_bleui:Cx([.016,.038,.155],.05,{rim:[.3,.26,.55],finish:gx.domed}),acier_bleui_fente:Cx([.003,.004,.009],.2,{rim:[.02,.02,.03]}),bleu_aiguille:Cx([.016,.038,.155],.05,{rim:[.3,.26,.55]}),spiral_bleui:Cx([.04,.085,.33],.1,{rim:[.4,.36,.62]}),laiton_dore:Cx(yx,.055),laiton_dore_cercle:Cx(yx,.055,{finish:gx.circular}),or_poli:Cx(yx,.04),laque:Cx([.03,.024,.02],.22,{rim:[.35,.3,.25]}),glucydur:Cx(xx,.045),glucydur_cercle:Cx(xx,.045,{finish:gx.balance}),or_rose:Cx(bx,.035,{bounce:.45}),or_rose_brosse:Cx(bx,.05,{finish:gx.band,bounce:.45}),argent:wx(Sx,.12,10),argent_guilloche:wx(Sx,.12,10,{finish:gx.guilloche}),argent_brosse:wx(Sx,.12,10,{finish:gx.brushed}),encre:wx([.012,.012,.014],.1,.35),rubis:{...Cx([.6,.02,.05],.02),kind:hx.ruby}},Ex=Object.keys(Tx),e5=Object.values(Tx),t5=`:map`,n5={bezel:[[19.02,2.77],[19.02,2.13],[18.15,2.13],[18.15,2.07],[18.6,1.11],[18.86,.91],[18.86,.65]],front:[[19.6,1.2],[19.6,.62],[18.8,.62],[18.8,-.02],[18.36,-.02],[18.36,-.63],[18.04,-.63]],back:[[19.02,6.47],[19.02,5.83],[17.6,5.83],[17.6,5.77],[18.6,4.81],[18.86,4.61],[18.86,4.35]],inside:[[19.6,4.9],[19.6,4.32],[18.6,4.32],[18.6,2.02],[18.04,2.02],[18.04,.63],[18.36,.63]]},r5={middle:26.5,radius:3.25,half:1.88},i5={middle:27.45,radius:5.42,thin:.62,thick:1},a5={radius:21.5,half:4.73},o5=.02,s5=Object.values(n5).flat(),c5=e=>e.toFixed(3),l5=e=>`vec2(${e.map(c5).join(`, `)})`,u5=`
const int NONE = 0;
const int BEZEL = 1;
const int FRONT = 2;
const int BACK = 3;
const int INSIDE = 4;
const int CROWN = 5;
const int BOW = 6;
const int PENDANT = 7;
const int FLANK = 8;

const int RING_POINTS = ${n5.bezel.length};
const vec2 RINGS[${s5.length}] = vec2[](${s5.map(l5).join(`, `)});
const float STEM = ${c5(-1.85)};
const float FAR = 1e3;
/** Millimetres by which walls overlap, so that no light gets through their corners. */
const float OVERLAP = 0.005;

/**
 * Whether a point belongs to the ring that opens at rim. At the edge of a face, a pixel stands for a point past that
 * edge: the ledge under the rim then seems to go on into the metal, where there is nothing else to see.
 */
bool isWithin(vec2 rim, float radius, float height) {
  return radius < rim.x + (height < rim.y - 0.3 ? 0.3 : 0.005);
}

/** What a point of a part mirrors first: the walls around it, or the other parts. */
int shapeOf(int part, vec3 at, vec3 n) {
  if (part == CROWN_PART) return CROWN;
  if (part == BOW_PART) return BOW;
  float radius = length(at.xy);
  // the faces of a joint turn their back to the ring
  if (part == BEZEL_PART) return isWithin(${l5(n5.bezel[0])}, radius, at.z) && n.z > -0.95 ? BEZEL : FLANK;
  if (part == BACK_PART) return isWithin(${l5(n5.back[0])}, radius, -at.z) && n.z < 0.95 ? BACK : FLANK;
  if (part != BAND_PART) return NONE;
  if (radius > ${c5(a5.radius+o5)}) return PENDANT;
  if (at.z > ${c5(n5.front[6][1]-o5)}) return isWithin(${l5(n5.front[0])}, radius, at.z) ? FRONT : FLANK;
  return isWithin(${l5(n5.inside[0])}, radius, -at.z) ? INSIDE : FLANK;
}

/** The film brushes the whole band of the case, and its file only says so of the flank. */
bool isBrushedRing(int shape) { return shape == FRONT || shape == INSIDE; }

struct Hit {
  float t; // FAR when nothing is met
  vec3 n;
};

/** Distance from p, inside a wall that goes from one circle to another, to where d meets it. */
float toWall(vec2 low, float slope, vec3 p, vec3 d) {
  float radius = low.x + slope * (p.z - low.y);
  float wider = slope * d.z;
  float a = dot(d.xy, d.xy) - wider * wider;
  float b = dot(p.xy, d.xy) - radius * wider;
  float c = dot(p.xy, p.xy) - radius * radius;
  float square = b * b - a * c;
  if (square < 0.0) return FAR;
  float root = sqrt(square);
  return b > 0.0 ? -c / (b + root) : (root - b) / (abs(a) < 1e-5 ? 1e-5 : a);
}

struct Seen {
  float amount; // share of the light that is cut
  Hit hit;
};

/** The wall of a polished ring that a ray meets first. */
Seen inRing(int ring, vec3 p, vec3 d, float amount) {
  Hit hit = Hit(FAR, vec3(0.0));
  int first = (ring - BEZEL) * RING_POINTS;
  // a pixel on the edge of a wall starts from past its corner
  float outside = length(p.xy);
  for (int i = first + 1; i < first + RING_POINTS - 1; i += 2) {
    vec2 corner = RINGS[i];
    float over = p.z - corner.y;
    if (abs(over) > 0.1 || outside > corner.x + 0.1) continue;
    if (outside > RINGS[i + 1].x + 0.1) {
      p.z = max(p.z, corner.y + 1e-3);
      p.xy *= min(1.0, (corner.x - 1e-3) / outside);
    } else if (RINGS[i + 1].x > corner.x && over < 0.03) {
      p.z = min(p.z, corner.y - 2.0 * OVERLAP);
    }
  }
  for (int i = first; i < first + RING_POINTS - 1; i++) {
    vec2 high = RINGS[i];
    vec2 low = RINGS[i + 1];
    float tall = high.y - low.y;
    float slope = (high.x - low.x) / max(tall, 1e-3);
    bool ledge = tall < 1e-3;
    float t = !ledge ? toWall(low, slope, p, d) : d.z < 0.0 ? (low.y - p.z) / d.z : FAR;
    if (t < 0.0 || t >= hit.t) continue;
    vec3 at = p + d * t;
    float radius = length(at.xy);
    if (ledge ? radius < low.x || radius > high.x + OVERLAP : at.z < low.y - OVERLAP || at.z > high.y + OVERLAP) continue;
    hit = Hit(t, ledge ? vec3(0.0, 0.0, 1.0) : normalize(vec3(-at.xy / radius, slope)));
  }
  return Seen(hit.t < FAR ? amount : 0.0, hit);
}

/**
 * What walls that are brushed around mirror of each other. The brushing spreads each ray up and down into a fan as wide as
 * spread, where the walls have no edge. full is 1 when the dial and the movement are in place, 0 when the case is empty.
 */
Seen inBrushedRing(int ring, vec3 p, vec3 d, float spread, float full) {
  int first = (ring - BEZEL) * RING_POINTS;
  float level = max(length(d.xy), 1e-3);
  vec2 along = d.xy / level;
  float slope = d.z / level;
  float width = spread * (1.0 + slope * slope);
  float ahead = dot(p.xy, along);
  float aside = dot(p.xy, p.xy) - ahead * ahead;
  vec2 top = RINGS[first];
  // an empty case is open to its other end
  vec2 end = mix(vec2(top.x, -RINGS[(FRONT + INSIDE - ring - BEZEL) * RING_POINTS].y), RINGS[first + RING_POINTS - 2], full);
  float across = max(0.01, sqrt(max(0.0, top.x * top.x - aside)) - ahead);
  float above = smoothstep(-1.0, 1.0, (slope - (top.y - p.z) / across) / width);
  float under = max(0.01, sqrt(max(0.0, end.x * end.x - aside)) - ahead);
  float below = smoothstep(-1.0, 1.0, ((end.y - p.z) / under - slope) / width);
  // a ledge between the wall and the opening hides some of it
  float hidden = 0.0;
  for (int i = first + 2; i < first + RING_POINTS; i += 2) {
    vec2 edge = RINGS[i];
    float over = p.z - edge.y;
    if (over < 1e-3 || length(p.xy) < edge.x + 0.05) continue;
    float past = max(0.01, -ahead - sqrt(max(0.0, edge.x * edge.x - aside)));
    hidden = max(hidden, smoothstep(-1.0, 1.0, (-over / past - slope) / width));
  }
  vec2 at = p.xy + along * across;
  return Seen(1.0 - above - max(0.0, below - hidden), Hit(across / level, vec3(-normalize(at), 0.0)));
}

/** Distance to where a ray gets clear of the walls, FAR when it stays along them. */
float outOfRing(int ring, vec3 p, vec3 d) {
  float radius = RINGS[(ring - BEZEL) * RING_POINTS + 2].x - 0.1;
  float a = dot(d.xy, d.xy);
  float b = dot(p.xy, d.xy);
  float c = dot(p.xy, p.xy) - radius * radius;
  if (c <= 0.0) return 0.0;
  float square = b * b - a * c;
  return b < 0.0 && square > 0.0 ? c / (sqrt(square) - b) : FAR;
}

/** Distance to a box with round edges, turned about an axis: across it and along it. */
float roundedBox(vec2 at, vec2 size, float edge) {
  vec2 off = abs(at) - size + edge;
  return min(max(off.x, off.y), 0.0) + length(max(off, 0.0)) - edge;
}

float gapTo(int shape, vec3 q) {
  q.z -= STEM;
  float around = length(q.xz);
  if (shape == CROWN) return roundedBox(vec2(around, q.y - ${c5(r5.middle)}), vec2(${c5(r5.radius)}, ${c5(r5.half)}), 0.6);
  if (shape == BOW) {
    float wire = mix(${c5(i5.thin)}, ${c5(i5.thick)}, smoothstep(23.5, 32.0, q.y));
    return length(vec2(length(q.xy - vec2(0.0, ${c5(i5.middle)})) - ${c5(i5.radius)}, q.z)) - wire;
  }
  if (shape == PENDANT) {
    float neck = roundedBox(vec2(around, q.y - 21.9), vec2(2.25 + 0.3 * max(0.0, 22.4 - q.y), 2.4), 0.1);
    float bead = length(vec2(around - 2.36, q.y - 24.22)) - 0.21;
    return min(neck, bead);
  }
  return roundedBox(vec2(length(q.xy), q.z), vec2(${c5(a5.radius)}, ${c5(a5.half)}), 2.2);
}

/** A ray as a part sees it from its place in the finished watch. */
struct Ray {
  vec3 from;
  vec3 along;
  vec4 turn;
  float scale; // of the part, which is small while it waits aside
  float there; // opacity of the part, and 0 when the ray passes far from it
};

vec3 pointOf(Ray ray, float t) {
  return ray.from + ray.along * (t / ray.scale);
}

/** The part fits in a ball of radius reach around its middle, given along the watch. */
Ray seenBy(int part, vec3 p, vec3 d, float middle, float reach) {
  vec4 turn = rowOf(part, TURN);
  vec4 place = rowOf(part, PLACE);
  vec4 back = vec4(-turn.xyz, turn.w);
  float scale = max(place.w, 1e-3);
  vec3 from = turned(back, p - place.xyz) / scale + rowOf(part, HOME).xyz;
  vec3 along = turned(back, d);
  vec3 off = vec3(0.0, middle, STEM) - from;
  float ahead = dot(off, along);
  bool passes = ahead < -reach || dot(off, off) - ahead * ahead > reach * reach;
  return Ray(from, along, turn, scale, passes || place.w <= 0.0 ? 0.0 : rowOf(part, LOOK).x);
}

/** The other round parts that a cone of light meets when it leaves one of them. */
Seen amongParts(int self, vec3 p, vec3 d, float cone) {
  int shapes[4] = int[](CROWN, BOW, PENDANT, FLANK);
  Ray rays[4] = Ray[](
    seenBy(CROWN_PART, p, d, ${c5(r5.middle)}, 5.0),
    seenBy(BOW_PART, p, d, ${c5(i5.middle)}, 7.5),
    seenBy(BAND_PART, p, d, 22.0, 4.5),
    seenBy(BAND_PART, p, d, 0.0, 23.0)
  );
  for (int j = 0; j < 4; j++) if (shapes[j] == self) rays[j].there = 0.0;
  if (rays[0].there + rays[1].there + rays[2].there + rays[3].there <= 0.0) return Seen(0.0, Hit(0.0, d));
  float clear = 1.0;
  float at = 0.0;
  int who = 0;
  float t = 0.02;
  for (int i = 0; i < 16 && t < 24.0; i++) {
    float gap = FAR;
    int nearest = 0;
    for (int j = 0; j < 4; j++) {
      if (rays[j].there <= 0.0) continue;
      float other = gapTo(shapes[j], pointOf(rays[j], t)) * rays[j].scale;
      if (other >= gap) continue;
      gap = other;
      nearest = j;
    }
    float open = gap / (cone * t + 0.02);
    if (open < clear) {
      clear = open;
      at = t;
      who = nearest;
    }
    if (gap < 0.01) break;
    t += gap;
  }
  if (clear >= 1.0) return Seen(0.0, Hit(0.0, d));
  Ray ray = rays[who];
  vec3 q = pointOf(ray, at);
  const vec2 E = vec2(0.02, 0.0);
  vec3 slope = vec3(gapTo(shapes[who], q + E.xyy), gapTo(shapes[who], q + E.yxy), gapTo(shapes[who], q + E.yyx)) - gapTo(shapes[who], q);
  return Seen((1.0 - smoothstep(0.0, 1.0, clear)) * ray.there, Hit(at, turned(ray.turn, normalize(slope))));
}
`,d5=`
uniform highp sampler2D parts;

const int TURN = 0;
const int PLACE = 1; // xyz, and scale, which is 0 off stage
const int HOME = 2;  // xyz of the finished watch, and layer
const int LOOK = 3;  // opacity, glow, 1 for the hairspring, share in the map of the layer

vec4 rowOf(int part, int kind) {
  return texelFetch(parts, ivec2(kind, part), 0);
}

vec3 turned(vec4 q, vec3 v) {
  return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v);
}
`,f5=`
${d5}
const int BENDS = 32;
attribute vec4 owner; // part, surface, and place along the hairspring, from 0 at the collet to 255 at the stud

vec4 row(int kind) {
  return rowOf(int(owner.x), kind);
}

/** Turn of this vertex about the axis of the balance, and how far it moves out. Only the hairspring changes shape: it breathes. */
vec2 bend() {
  if (row(LOOK).z == 0.0) return vec2(0.0);
  float at = owner.z / 255.0 * float(BENDS - 1);
  int i = min(int(at), BENDS - 2);
  int first = PART_COUNT * 4;
  vec2 from = texelFetch(parts, ivec2((first + i) % 4, (first + i) / 4), 0).xy;
  vec2 to = texelFetch(parts, ivec2((first + i + 1) % 4, (first + i + 1) / 4), 0).xy;
  return mix(from, to, at - float(i));
}

vec3 swung(vec3 v, float angle) {
  float c = cos(angle);
  float s = sin(angle);
  return vec3(c * v.x - s * v.y, s * v.x + c * v.y, v.z);
}

/** The vertex from the origin of its part. */
vec3 shaped() {
  vec3 local = position - row(HOME).xyz;
  vec2 bent = bend();
  if (bent == vec2(0.0)) return local;
  local.xy *= 1.0 + bent.y / length(local.xy);
  return swung(local, bent.x);
}

/** The point that every vertex of a part off stage shares, out of sight. */
const vec4 OFF_STAGE = vec4(2.0, 2.0, 2.0, 1.0);
`,p5=[n5.bezel[4],n5.bezel[2],n5.bezel[0]],m5=`
uniform sampler2D hands;  // from above, one hand a channel
uniform vec3 handHeight;
uniform vec4 bezel;       // how far it is from its place, and opacity
uniform float bezelScale; // small while it waits aside
const vec2 BEZEL_EDGES[${p5.length}] = vec2[](${p5.map(e=>`vec2(${e.map(e=>e.toFixed(2)).join(`, `)})`).join(`, `)});

const float BEZEL_OUTSIDE = ${21 .toFixed(1)};
const float DIAL_RADIUS = ${18.7.toFixed(1)};
const float DIAL_TOP = 0.4; // over the origin of the dial
const vec3 DIAL_COLOR = vec3(${Sx.map(e=>e.toFixed(3)).join(`, `)});

/** Shares of a cone of light, of half width spread, that the hands and the bezel cut on its way from p along d. */
vec2 overDial(vec3 p, vec3 d, float spread) {
  const float SIDE = ${17 .toFixed(1)};
  const float PIXEL = 2.0 * SIDE / ${512 .toFixed(1)};
  float along = 1.0 / max(d.z, 0.05);
  vec2 slope = d.xy * along;
  float open = 1.0;
  for (int i = 0; i < 3; i++) {
    float height = handHeight[i] - p.z;
    if (height <= 0.0) continue;
    vec2 at = p.xy + slope * height;
    float blur = max(PIXEL, spread * height * along);
    float beyond = max(abs(at.x), abs(at.y)) - SIDE;
    float cut = textureLod(hands, at / (2.0 * SIDE) + 0.5, log2(1.4 * blur / PIXEL))[i];
    open *= 1.0 - cut * clamp(1.0 - beyond / blur, 0.0, 1.0);
  }
  float rim = 0.0;
  for (int i = 0; i < ${p5.length}; i++) {
    vec2 edge = BEZEL_EDGES[i] * bezelScale;
    float height = edge.y + bezel.z - p.z;
    if (height <= 0.0) continue;
    float blur = max(PIXEL, spread * height * along);
    float radius = length(p.xy + slope * height - bezel.xy);
    // light also goes around a bezel that is not in place yet
    rim = max(rim, smoothstep(-blur, blur, radius - edge.x) * smoothstep(-blur, blur, BEZEL_OUTSIDE * bezelScale - radius));
  }
  return vec2(1.0 - open, rim * bezel.w);
}

struct UnderHands {
  vec2 cut;  // shares of a reflection that the hands and the bezel cut
  float key; // share of the key lamp that comes down to the dial
};

/** What the hands and the bezel leave to p, which mirrors a cone along r. The key lamp is wide: each half of it is asked for. */
UnderHands underHands(vec3 p, vec3 r, float cone) {
  UnderHands under = UnderHands(vec2(0.0), 0.0);
  vec3 across = lampAcross[0] * (0.45 * lampShape[0].x);
  for (int side = -1; side <= 1; side++) {
    bool isMirrored = side == 0;
    vec2 cut = overDial(p, isMirrored ? r : normalize(lampAt[0] + across * float(side) - p), isMirrored ? cone : 0.2);
    if (isMirrored) under.cut = cut;
    else under.key += 0.5 * (1.0 - cut.x) * (1.0 - cut.y);
  }
  return under;
}
`,h5=`
${f5}
varying vec4 vHand;

void main() {
  vec4 place = row(PLACE);
  float there = place.w > 0.0 ? row(LOOK).x : 0.0;
  int hand = int(owner.x) - FIRST_HAND;
  vHand = there * vec4(hand == 0, hand == 1, hand == 2, 0.0);
  vec3 at = place.xyz + turned(row(TURN), shaped() * place.w);
  gl_Position = there > 0.0 ? vec4(at.xy / ${17 .toFixed(1)}, 0.0, 1.0) : OFF_STAGE;
}
`,g5=`
varying vec4 vHand;

void main() {
  gl_FragColor = vHand;
}
`,_5=function(...e){return o.filter(t=>e.includes(t.group)).map(e=>e.name)}(`aiguilles`),v5=Math.min(..._5.map(e=>c.indexOf(e))),y5=c.indexOf(`lunette`),b5=class{#e=new va(512,512,{magFilter:st,minFilter:lt,generateMipmaps:!0,depthBuffer:!1,samples:4});#t=new as;#n=new mx;#r;uniforms={hands:{value:this.#e.texture},handHeight:{value:new W},bezel:{value:new ga},bezelScale:{value:1}};constructor(e,t){this.#r=new Y(void 0,new ig({defines:{...e},uniforms:{...t},vertexShader:h5,fragmentShader:g5,blending:5,blendEquation:104,blendSrc:201,blendDst:201,depthTest:!1,toneMapped:!1})),this.#r.frustumCulled=!1,this.#t.add(this.#r)}set shape({hands:e}){this.#r.geometry=e}async compile(e,t){await px(this.#e,e,this.#t,t)}draw(e,t,n,r){let i=_5.map((e,t)=>{let i=n[v5+t];return i===void 0?0:r.boxOf(e).getCenter(new W).applyMatrix4(i.matrix).z});this.uniforms.handHeight.value.fromArray(i);let a=n[y5];if(a!==void 0){let{position:e,scale:t,visible:n}=a.pivot,{x:r,y:i,z:o}=e.clone().addScaledVector(a.home,-t.x);this.uniforms.bezel.value.set(r,i,o,n?a.look.opacity:0),this.uniforms.bezelScale.value=t.x}let o=_5.flatMap((e,t)=>n[v5+t]?.state??[]);this.#n.recognizes([r.hands.id,...o])&&e.properties.has(this.#e)||(e.setRenderTarget(this.#e),e.clear(),e.render(this.#t,t))}dispose(){this.#e.dispose(),this.#r.material.dispose()}},x5=.6,S5=()=>Array.from({length:4},()=>new W),C5=[1,.975,.94],w5=[.84,.92,1],T5=[1,.885,.76],E5=new W(0,1,0),e7=new W(0,0,100),t7=-.85,n7=new W(0,.62,.785);function r7(e,t=0){let n=.6*Math.min(t,40),r=e.z,i=new W(-.32*r,.1,.86*Math.abs(r)).addScaledVector(e,r<0?-1:1).normalize(),a=e=>i.clone().multiplyScalar(2*i.dot(e)).sub(e);return{lamps:[{at:a(e7).toArray(),toward:[0,0,0],up:a(E5).toArray(),half:[38+n,26+n],color:C5,power:4.3-.095*n,falloff:.72},{at:[95,14,6],toward:[0,0,0],up:[0,1,0],half:[6,70],color:w5,power:11,falloff:.4},{at:[-95,-6,0],toward:[0,0,0],up:[0,1,0],half:[5,60],color:T5,power:9,falloff:.4},{at:[0,24,108],toward:[0,0,0],up:[0,1,0],half:[50,7],color:[1,1,1],power:3,falloff:.3}],room:{low:[.01,.011,.014],high:[.03,.032,.038],side:[.02,.022,.028]}}}function i7({at:e,toward:t,up:n}){let r=new W(...e),i=new W(...t).sub(r).normalize(),a=new W(...n).cross(i).normalize();return{place:r,facing:i,across:a,height:i.clone().cross(a)}}function a7(e,t,n,r){let[i]=r7(t.clone().applyQuaternion(e.clone().invert())).lamps,{place:a,height:o}=i7(i);return a.addScaledVector(o,t7*i.half[1]).applyQuaternion(e).sub(n).normalize().add(r.clone().sub(n).normalize()).normalize()}var o7=class{uniforms={lampAt:{value:S5()},lampAcross:{value:S5()},lampUp:{value:S5()},lampFacing:{value:S5()},lampShape:{value:Array.from({length:4},()=>new ga)},lampColor:{value:S5()},roomLow:{value:new W},roomHigh:{value:new W},roomSide:{value:new W},toRoom:{value:new G}};set({lamps:e,room:t},n,r){let{lampAt:i,lampAcross:a,lampUp:o,lampFacing:s,lampShape:c,lampColor:l,roomLow:u,roomHigh:d,roomSide:f,toRoom:p}=this.uniforms,m=r.getMaxScaleOnAxis();for(let[t,u]of e.entries()){let{half:e,color:d,power:f,falloff:p}=u,{place:h,facing:g,across:_,height:v}=i7(u);i.value[t]?.copy(h).applyQuaternion(n).applyMatrix4(r),s.value[t]?.copy(g).applyQuaternion(n).transformDirection(r),a.value[t]?.copy(_).applyQuaternion(n).transformDirection(r),o.value[t]?.copy(v).applyQuaternion(n).transformDirection(r),c.value[t]?.set(e[0]*m,e[1]*m,(x5*m)**2,p),l.value[t]?.set(...d).multiplyScalar(f)}u.value.set(...t.low),d.value.set(...t.high),f.value.set(...t.side),p.value.setFromMatrix4(r.clone().multiply(new q().makeRotationFromQuaternion(n))).invert().multiplyScalar(m)}},s7=3960,c7=.56,l7=150,u7=95,d7=.042;function f7(e,t){return{angle:-t*(1-e),outward:d7*t*Math.sin(Math.PI*Math.min(1,1.12*e))}}function p7(e,t){let n=(Math.hypot(e,t)-c7)/1.96*(1-l7/s7),r=u7-H.radToDeg(Math.atan2(t,-e)),i=Math.round(((1-n)*s7-r)/360);return H.clamp(1-(r+360*i)/s7,0,1)}var m7=4,h7=c.indexOf(`spiral`),g7=class{#e=new Float32Array((o.length+32/m7)*m7*4);texture=new dd(this.#e,m7,o.length+32/m7,Tt,gt);constructor(){this.texture.minFilter=it,this.texture.magFilter=it}write(e,t){for(let[n,{pivot:r,home:i,look:a}]of e.entries()){let e=n*m7*4,{index:o=0,share:s=1}=t[n]??{};r.quaternion.toArray(this.#e,e),r.position.toArray(this.#e,e+4),this.#e[e+7]=r.visible?r.scale.x:0,i.toArray(this.#e,e+8),this.#e[e+11]=o,this.#e.set([a.opacity,a.glow,+(n===h7),s],e+12)}let n=H.degToRad(e[h7]?.wind??0);for(let e=0;e<32;e++){let{angle:t,outward:r}=f7(e/31,n);this.#e.set([t,r],(o.length*m7+e)*4)}this.texture.needsUpdate=!0}dispose(){this.texture.dispose()}},_7=1024,v7=_7/3,y7=.06,b7=.11,x7=3,S7=[[-1,-1],[1,-1],[-1,1],[1,1]],C7=new e1,w7=()=>Array.from({length:10},()=>new ga(0,0,1,1)),T7=class{#e=new va(2*_7,_7,{count:2,magFilter:st,minFilter:lt,generateMipmaps:!0});#t=new as;#n=new mx;uniforms={reliefColor:{value:this.#e.textures[0]},reliefHeight:{value:this.#e.textures[1]},layerWindow:{value:w7()},layerRange:{value:w7()}};constructor(){let[,e]=this.#e.textures;e!==void 0&&Object.assign(e,{format:tn,type:_t})}set mesh(e){this.#t.add(e)}async compile(e){await px(this.#e,e,this.#t,C7)}draw(e,t,n,r,i){let a=new W(0,0,-1).transformDirection(t.matrixWorld).transformDirection(n),o=a.z<0?1:-1,s=Math.min(1,Math.max(0,(Math.abs(a.z)-.04)/.16));for(let[e,i]of r.entries()){if(i.isEmpty())continue;let[r,a]=o>0?[i.min.z,i.max.z]:[-i.max.z,-i.min.z],c=E7(i,e9(t,n,i),e===0?_7:v7);this.uniforms.layerWindow.value[e]?.copy(c),this.uniforms.layerRange.value[e]?.set(o,r-.01,a+.01,s*(1-H.smoothstep(c.w,y7,b7)))}let{layerWindow:c,layerRange:l}=this.uniforms,u=c.value.flatMap(e=>[...e]),d=l.value.flatMap(({y:e,z:t})=>[e,t]);this.#n.recognizes([o,...u,...d,...i(o)])&&e.properties.has(this.#e)||(e.setRenderTarget(this.#e),e.clear(),e.render(this.#t,C7))}dispose(){this.#e.dispose()}};function E7(e,t,n){t.expandByScalar(x7).intersect(e),t.isEmpty()&&t.copy(e);let{x:r,y:i}=t.getSize(new W),a=2**(Math.ceil(Math.log2(Math.max(r,i,4)/2+.2)*4)/4),o=2*a/n,s=t.getCenter(new W).divideScalar(o).round().multiplyScalar(o);return new ga(s.x,s.y,a,o)}function e9(e,t,n){let r=new bs;for(let[i,a]of S7){let o=new W(i,a,-1).unproject(e).applyMatrix4(t),s=new W(i,a,1).unproject(e).applyMatrix4(t);for(let e of[n.min.z,n.max.z]){let t=(e-o.z)/(s.z-o.z);if(!(t>0&&t<1))return n.clone();r.expandByPoint(o.clone().lerp(s,t))}}return r.min.z=n.min.z,r.max.z=n.max.z,r}var t9=`
uniform vec3 lampAt[LAMP_COUNT];
uniform vec3 lampAcross[LAMP_COUNT];
uniform vec3 lampUp[LAMP_COUNT];
uniform vec3 lampFacing[LAMP_COUNT];
uniform vec4 lampShape[LAMP_COUNT]; // half width, half height, softness squared, fall-off toward the edges
uniform vec3 lampColor[LAMP_COUNT];
uniform vec3 roomLow;
uniform vec3 roomHigh;
uniform vec3 roomSide;
uniform mat3 toRoom;

/** The dark room between the lamps. */
vec3 room(vec3 direction) {
  vec3 d = toRoom * direction;
  float up = d.z * 0.5 + 0.5;
  float side = 1.0 - abs(d.z);
  return mix(roomLow, roomHigh, up * up) + roomSide * (side * side * (0.6 + 0.4 * d.x));
}

/** Share of a blurred step of half width a seen at x, with the heavy tail of a satin metal. */
float window(float x, float a, float spread) {
  float p = x + a;
  float m = x - a;
  return 0.5 * (p * inversesqrt(p * p + spread) - m * inversesqrt(m * m + spread));
}

/** One lamp mirrored at p in direction r. e1 and e2 say how far the grain of the metal spreads the reflection. */
vec3 lamp(int i, vec3 p, vec3 r, vec3 e1, vec3 e2) {
  vec3 facing = lampFacing[i];
  float toward = dot(r, facing);
  float seen = clamp(toward * -14.0, 0.0, 1.0);
  float slope = 1.0 / min(toward, -0.03);
  vec3 d = lampAt[i] - p;
  float t = dot(d, facing) * slope;
  if (t <= 0.0 || seen <= 0.0) return vec3(0.0);
  vec3 q = r * t - d;
  vec3 across = lampAcross[i];
  vec3 up = lampUp[i];
  float x = dot(q, across);
  float y = dot(q, up);
  float rx = dot(r, across) * slope;
  float ry = dot(r, up) * slope;
  vec2 off = vec2(dot(e1, facing), dot(e2, facing));
  vec2 jx = t * (vec2(dot(e1, across), dot(e2, across)) - rx * off);
  vec2 jy = t * (vec2(dot(e1, up), dot(e2, up)) - ry * off);
  vec4 shape = lampShape[i];
  float sx = shape.z + dot(jx, jx);
  float sy = shape.z + dot(jy, jy);
  float middle = x * x / (shape.x * shape.x + 2.0 * sx) + y * y / (shape.y * shape.y + 2.0 * sy);
  float falloff = max(0.03, 1.0 - shape.w * min(1.0, 0.6 * middle));
  return lampColor[i] * (window(x, shape.x, sx) * window(y, shape.y, sy) * falloff * seen);
}

vec3 lamps(vec3 p, vec3 r, vec3 e1, vec3 e2) {
  vec3 sum = vec3(0.0);
  for (int i = 0; i < LAMP_COUNT; i++) sum += lamp(i, p, r, e1, e2);
  return sum;
}

float edgeAngle(vec3 a, vec3 b, vec3 n) {
  vec3 c = cross(a, b);
  float size = length(c);
  return size > 1e-6 ? acos(clamp(dot(a, b), -1.0, 1.0)) * dot(c, n) / size : 0.0;
}

/** Light that a matt surface gets from one lamp: the exact form factor of a rectangle. */
vec3 lit(int i, vec3 p, vec3 n) {
  vec3 d = lampAt[i] - p;
  if (dot(d, lampFacing[i]) >= 0.0 || dot(normalize(d), n) < -0.2) return vec3(0.0);
  vec3 a = lampAcross[i] * lampShape[i].x;
  vec3 b = lampUp[i] * lampShape[i].y;
  vec3 q0 = normalize(d - a - b);
  vec3 q1 = normalize(d + a - b);
  vec3 q2 = normalize(d + a + b);
  vec3 q3 = normalize(d - a + b);
  float sum = edgeAngle(q0, q1, n) + edgeAngle(q1, q2, n) + edgeAngle(q2, q3, n) + edgeAngle(q3, q0, n);
  return lampColor[i] * (abs(sum) * 0.15915494);
}
`,n9=`
${f5}
varying vec3 vAt;
varying vec3 vNormal;
varying float vEdge;
varying float vThere;

/** 0 for a crystal that is set in its ring, 1 once it stands clear of it. */
float outOfRing(vec3 way) {
  int ring = int(owner.x) == CRYSTAL_PART ? BEZEL_PART : BACK_PART;
  vec4 place = rowOf(ring, PLACE);
  return place.w > 0.0 ? smoothstep(1.0, 4.0, distance(way, place.xyz - rowOf(ring, HOME).xyz)) : 1.0;
}

void main() {
  vec4 place = row(PLACE);
  vThere = row(LOOK).x;
  if (place.w <= 0.0 || vThere <= 0.0) {
    gl_Position = OFF_STAGE;
    return;
  }
  vec4 turn = row(TURN);
  vAt = place.xyz + turned(turn, (position - row(HOME).xyz) * place.w);
  vNormal = turned(turn, normal);
  vEdge = smoothstep(0.5, 0.9, 1.0 - abs(normal.z)) * outOfRing(place.xyz - row(HOME).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vAt, 1.0);
}
`,r9=`
#include <common>
${t9}
// the key stands where the dial mirrors it, so the crystal would show it over its whole face
const float KEY_SHARE = 0.06;
// enough of the strips to tell that there is a crystal, too little to hide the hands when the watch turns
const float STRIP_SHARE = 0.3;
/** Light that a crystal gathers and lets out by its edge, the only thing one sees of it when it stands alone. */
const vec3 EDGE = vec3(0.045, 0.055, 0.07);
uniform vec3 eye;
varying vec3 vAt;
varying vec3 vNormal;
varying float vEdge;
varying float vThere;

void main() {
  vec3 n = normalize(vNormal);
  vec3 v = normalize(eye - vAt);
  float facing = clamp(dot(n, v), 0.0, 1.0);
  float k = 1.0 - facing;
  float k2 = k * k;
  float mirror = min(0.8, 0.042 * (0.35 + 0.65 * k) + 0.9 * k2 * k2 * k);
  vec3 r = n * (2.0 * facing) - v;
  vec3 t = normalize(cross(vec3(0.0, 0.1, 1.0), n));
  vec3 seen = lamp(0, vAt, r, t * 0.012, cross(n, t) * 0.012) * KEY_SHARE + room(r) * 0.5;
  for (int i = 1; i < LAMP_COUNT; i++) seen += lamp(i, vAt, r, t * 0.012, cross(n, t) * 0.012) * STRIP_SHARE;
  vec3 color = seen * vec3(0.85, 0.92, 1.12) * mirror + EDGE * vEdge;
  gl_FragColor = vec4(color * vThere, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  gl_FragColor.a = max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b));
}
`,i9=`
${t9}
${f5}
${ix}
uniform bool fading; // whether this pass draws the parts that fade, or those that are whole
uniform vec3 surfaceBase[SURFACE_COUNT];
uniform vec4 surfaceRim[SURFACE_COUNT];   // color at a grazing angle, polish
uniform vec4 surfaceKind[SURFACE_COUNT];  // kind, finish, varnish, bounce

varying vec3 vAt;      // in the frame of the watch
varying vec3 vLocal;   // from the origin of the part, for what turns with it
varying vec3 vNormal;  // idem
// the rest is the same at the three corners of a triangle. To mark it flat would have an iPhone write every triangle
// again before each image: https://bugs.webkit.org/show_bug.cgi?id=246335
varying vec4 vTurn;
varying vec4 vHome; // and scale
varying vec3 vBase;
varying vec4 vRim;
varying vec4 vKind;
varying vec2 vLook;
varying vec3 vFill;
varying float vPart;
varying vec4 vWindow;
varying vec4 vRange;
varying vec4 vTile;

void main() {
  vec4 place = row(PLACE);
  vec4 look = row(LOOK);
  bool drawn = place.w > 0.0 && (fading ? look.x > 0.0 && look.x < 1.0 : look.x >= 1.0);
  if (!drawn) {
    gl_Position = OFF_STAGE;
    return;
  }
  int surface = int(owner.y);
  vTurn = row(TURN);
  vec4 home = row(HOME);
  int layer = int(home.w);
  vHome = vec4(home.xyz, place.w);
  vLocal = shaped();
  vNormal = swung(normal, bend().x);
  vAt = place.xyz + turned(vTurn, vLocal * place.w);
  vBase = surfaceBase[surface];
  vRim = surfaceRim[surface];
  vKind = surfaceKind[surface];
  vLook = look.xy;
  vPart = owner.x;
  vWindow = layerWindow[layer];
  vRange = layerRange[layer];
  vTile = tileOf(layer);
  // so wide a lobe that it hardly changes from one end of the watch to the other
  vFill = lamps(place.xyz, vec3(0.0, 0.0, vRange.x), vec3(1.1, 0.0, 0.0), vec3(0.0, 1.1, 0.0));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vAt, 1.0);
}
`,a9=`
#include <common>
${d5}
${t9}

/**
 * Up to three layers of scratches, from the coarse ones to the fine ones. A finish only says what it wants: they are
 * drawn in one place, because a graphics card writes out each call where it stands, and the first image waits for it.
 */
struct Scratches {
  mat3 tilt;  // where each layer tilts the metal
  vec3 depth; // 0 for a layer that is not there
  vec3 along; // place of the point across the scratches of each layer
  vec3 ends;  // and along them, for those that end
  ivec3 seed;
};

const Scratches NO_SCRATCHES = Scratches(mat3(0.0), vec3(0.0), vec3(0.0), vec3(0.0), ivec3(0));

struct Skin {
  vec3 n;
  vec3 grain;
  float along;
  float across;
  float gain;
  Scratches scratches;
};

uint scramble(uint x) {
  x ^= x >> 16;
  x *= 0x7feb352du;
  x ^= x >> 15;
  x *= 0x846ca68bu;
  return x ^ (x >> 16);
}

float chance(int i, int seed) {
  return float(scramble(uint(i) * 2654435761u + uint(seed) * 977u) & 0xffffffu) / 16777216.0;
}

float scratches(float x, int seed) {
  float cell = floor(x);
  float f = x - cell;
  return mix(chance(int(cell), seed), chance(int(cell) + 1, seed), f * f * (3.0 - 2.0 * f)) - 0.5;
}

float grains(float x, float y, int seed) {
  float cell = floor(y);
  float f = y - cell;
  f *= f * (3.0 - 2.0 * f);
  float sum = 0.0;
  for (int i = 0; i < 2; i++) {
    float share = i == 0 ? 1.0 - f : f;
    if (share > 0.0) sum += share * scratches(x, seed + (int(cell) + i) * 131);
  }
  return sum;
}

vec3 tiltOf(Scratches layers) {
  vec3 tilt = vec3(0.0);
  for (int i = 0; i < 3; i++) {
    if (layers.depth[i] > 0.0) tilt += layers.tilt[i] * (layers.depth[i] * grains(layers.along[i], layers.ends[i], layers.seed[i]));
  }
  return tilt;
}

/** Weight of a detail of this size, in millimetres, for a pixel of size foot. */
float visible(float size, float foot) {
  return clamp(0.8 * size / foot - 0.4, 0.0, 1.0);
}

/** Weight of the coarse scratches that stand for finer ones, of this size, where a pixel cannot show them. */
float instead(float size, float fine, float foot) {
  return visible(size, foot) * (1.0 - 0.75 * visible(fine, foot));
}

/** Scratches that never end on a flat face, all tilted the same way. */
Scratches endless(vec2 tilt, vec3 depth, vec3 along, ivec3 seed) {
  vec3 way = vec3(tilt, 0.0);
  return Scratches(mat3(way, way, way), depth, along, vec3(0.0), seed);
}

/** Cotes de Geneve: bands ground by a wheel, each slightly hollow, scratched in arcs. */
Skin stripes(vec2 p, float up, float foot) {
  const vec2 AXIS = vec2(0.8138785, 0.5810352);
  const float WIDTH = 1.55;
  float u = dot(p, AXIS) / WIDTH;
  float v = dot(p, vec2(-AXIS.y, AXIS.x));
  float band = floor(u);
  float f = u - band - 0.5;
  int k = int(band);
  float arc = v + f * f * WIDTH * 1.7;
  vec3 across = vec3(-AXIS.y, AXIS.x, 0.0);
  float bend = atan(3.4 * f);
  float c = cos(bend);
  float s = sin(bend);
  Skin skin;
  skin.n = vec3(AXIS * (f * 0.125), up);
  skin.scratches = Scratches(
    mat3(across, across, across),
    vec3(0.075 * instead(0.11, 0.03, foot), 0.15 * visible(0.03, foot), 0.10 * visible(0.008, foot)),
    arc * vec3(9.0, 38.0, 130.0),
    vec3(vec2(f * 1.5 + band * 7.0), band),
    ivec3(k * 17 + 5, k * 17, 9)
  );
  skin.grain = vec3(AXIS.x * c + AXIS.y * s, AXIS.y * c - AXIS.x * s, 0.0);
  skin.along = 0.05;
  skin.across = 0.15;
  skin.gain = 1.0 - 0.28 * smoothstep(0.44, 0.5, abs(f));
  return skin;
}

/** Perlage: overlapping spots of a turning peg. The bottom of the balance's recess is only frosted. */
Skin perlage(vec2 p, float up, float foot) {
  Skin skin;
  if (up > 0.0 && distance(p, RECESS) < 5.07) {
    float fine = 0.10 * visible(0.03, foot);
    skin.n = vec3(0.0, 0.0, up);
    skin.scratches = Scratches(mat3(1.0), vec3(fine, fine, 0.0), vec3(p.x * 38.0), vec3(p.y * 38.0), ivec3(5, 8, 0));
    skin.grain = vec3(1.0, 0.0, 0.0);
    skin.along = 0.17;
    skin.across = 0.17;
    skin.gain = 0.42;
    return skin;
  }
  const float PITCH = 0.44;
  const float RADIUS = 0.33;
  const float ROW = PITCH * 0.8660254;
  int row = int(floor(p.y / ROW));
  vec2 q = vec2(0.0);
  int spot = 0;
  // the last spots cover the first ones, and only four of them can reach this point
  for (int j = row + 1; j >= row && spot == 0; j--) {
    float shift = (j & 1) == 1 ? PITCH * 0.5 : 0.0;
    int column = int(floor((p.x - shift) / PITCH));
    for (int i = column + 1; i >= column; i--) {
      uint jitter = scramble(uint(i * 7919 + j * 104729)) & 0xffffu;
      vec2 at = vec2(float(i) * PITCH + shift, float(j) * ROW)
        + (vec2(float(jitter & 255u), float(jitter >> 8)) / 255.0 - 0.5) * 0.05 * PITCH;
      if (distance(p, at) < RADIUS) {
        q = p - at;
        spot = 1 + int(scramble(uint(i * 73 + j * 1511)) & 1023u);
        break;
      }
    }
  }
  float r = length(q) + 1e-6;
  vec2 out2 = q / r;
  // from afar the spots melt into an even satin
  float near = visible(0.08, foot);
  skin.n = vec3(out2 * ((r / RADIUS - 0.5) * 0.006), up);
  skin.scratches = endless(out2, vec3(0.13 * visible(0.025, foot), 0.0, 0.0), vec3(r * 62.0), ivec3(spot));
  skin.grain = vec3(-out2.y, out2.x, 0.0);
  skin.along = mix(0.11, 0.095, near);
  skin.across = mix(0.11, 0.125, near);
  skin.gain = mix(0.97, (1.0 - 0.10 * smoothstep(0.90, 1.0, r / RADIUS)) * (0.95 + 0.10 * chance(spot, 3)), near);
  return skin;
}

/** Colimacon: slanted scratches in two rings that turn opposite ways. */
Skin sunburst(vec2 p, float up, float foot) {
  const float SLANT = 0.62;
  const float SEAM = 4.55;
  float r = length(p) + 1e-6;
  vec2 out2 = p / r;
  vec2 round2 = vec2(-out2.y, out2.x);
  float way = r < SEAM ? 1.0 : -1.0;
  vec2 d = normalize(out2 * cos(SLANT) + round2 * (way * sin(SLANT)));
  float turn = atan(p.y, p.x) - way * tan(SLANT) * log(r);
  vec3 depth = vec3(0.08 * instead(0.12, 0.03, foot), 0.16 * visible(0.03, foot), 0.12 * visible(0.008, foot));
  Skin skin;
  skin.n = vec3(0.0, 0.0, up);
  skin.scratches = endless(vec2(-d.y, d.x), depth, turn * vec3(36.0, 150.0, 610.0), ivec3(3, 1, 2));
  skin.grain = vec3(d, 0.0);
  skin.along = 0.035;
  skin.across = 0.20;
  skin.gain = 1.0 - 0.35 * (1.0 - smoothstep(0.0, 0.035, abs(r - SEAM)));
  return skin;
}

/** Circular graining of the wheels. */
Skin circular(vec2 p, float up, float foot, float along, float across) {
  float r = length(p) + 1e-6;
  vec2 out2 = p / r;
  vec3 depth = vec3(0.07 * instead(0.09, 0.02, foot), 0.14 * visible(0.02, foot), 0.10 * visible(0.007, foot));
  Skin skin;
  skin.n = vec3(0.0, 0.0, up);
  skin.scratches = endless(out2, depth, r * vec3(11.0, 40.0, 150.0), ivec3(9, 7, 8));
  skin.grain = vec3(-out2.y, out2.x, 0.0);
  skin.along = along;
  skin.across = across;
  skin.gain = 1.0;
  return skin;
}

/** Head of a blued screw: slightly domed, polished in circles. */
Skin domed(vec2 p, float up, float foot) {
  float r = length(p) + 1e-6;
  vec2 out2 = p / r;
  float dome = 0.055 * r / (r + 0.25) * (0.6 + r);
  Skin skin;
  skin.n = vec3(out2 * dome, up);
  skin.scratches = endless(out2, vec3(0.035 * visible(0.02, foot), 0.0, 0.0), vec3(r * 70.0), ivec3(4));
  skin.grain = vec3(-out2.y, out2.x, 0.0);
  skin.along = 0.05;
  skin.across = 0.10;
  skin.gain = 1.0;
  return skin;
}

/** The dial: flamed guilloche in the middle, azure sub-dial, circular satin under the hours. */
Skin guilloche(vec2 p, float up, float foot) {
  const float TWO_PI = 6.2831853;
  Skin skin;
  skin.gain = 1.0;
  skin.scratches = NO_SCRATCHES;
  float r = length(p) + 1e-6;
  vec2 out2 = p / r;
  vec2 round2 = vec2(-out2.y, out2.x);
  vec2 q = p - vec2(0.0, -9.0);
  float s = length(q) + 1e-6;
  if (s < 4.57) {
    vec2 out3 = q / s;
    skin.n = vec3(out3 * sin(s * TWO_PI / 0.115) * 0.10 * visible(0.045, foot), up);
    skin.grain = vec3(-out3.y, out3.x, 0.0);
    skin.along = 0.05;
    skin.across = 0.20;
  } else if (r < 11.9) {
    const float RAYS = 108.0;
    float wave = atan(p.y, p.x) * RAYS + 1.5 * sin(r * 2.6);
    float pitch = TWO_PI * r / RAYS;
    // the engraving stops around the name
    float clear = smoothstep(0.78, 1.12, length(vec2(p.x / 6.3, (p.y - 6.15) / 2.35)));
    float depth = visible(pitch * 0.35, foot) * smoothstep(1.4, 4.5, r) * 0.10 * clear;
    float slope = cos(wave) * depth;
    skin.n = vec3(round2 * slope + out2 * clamp(slope * 1.5 * 2.6 * cos(r * 2.6) / RAYS * r, -0.2, 0.2), up);
    skin.grain = vec3(out2, 0.0);
    skin.along = 0.06;
    skin.across = 0.13;
    skin.gain = 1.0 - 0.25 * (1.0 - smoothstep(0.0, 0.07, 11.9 - r));
  } else {
    skin.n = vec3(0.0, 0.0, up);
    skin.scratches = endless(out2, vec3(0.05 * visible(0.02, foot), 0.0, 0.0), vec3(r * 60.0), ivec3(7));
    skin.grain = vec3(round2, 0.0);
    skin.along = 0.10;
    skin.across = 0.24;
  }
  return skin;
}

/** Straight brushing, on the back of the dial. */
Skin brushed(vec2 p, float up, float foot) {
  Skin skin;
  skin.n = vec3(0.0, 0.0, up);
  skin.scratches = endless(vec2(1.0, 0.0), vec3(0.10 * visible(0.03, foot), 0.08 * visible(0.009, foot), 0.0), p.x * vec3(30.0, 110.0, 0.0), ivec3(3, 6, 0));
  skin.grain = vec3(0.0, 1.0, 0.0);
  skin.along = 0.05;
  skin.across = 0.20;
  skin.gain = 1.0;
  return skin;
}

/** Brushing around the band of the case, on its walls and on its ledges. */
Skin band(vec3 p, vec3 n, float foot) {
  vec3 grain = vec3(-normalize(p.xy).y, normalize(p.xy).x, 0.0);
  vec3 across = cross(n, grain);
  bool isLedge = abs(n.z) > 0.9;
  // on a ledge, which the eye sees from above, deep scratches would pass for grooves
  float depth = isLedge ? 0.4 : 1.0;
  Skin skin;
  skin.n = n;
  skin.scratches = Scratches(
    mat3(across, across, across),
    depth * vec3(0.16 * visible(0.04, foot), 0.10 * visible(0.01, foot), 0.0),
    (isLedge ? length(p.xy) : p.z) * 26.0 * vec3(1.0, 5.3, 0.0),
    vec3(0.0),
    ivec3(3, 5, 0)
  );
  skin.grain = grain;
  skin.along = 0.04;
  skin.across = 0.17;
  skin.gain = 1.0;
  return skin;
}

Skin polished(vec3 n, float polish) {
  Skin skin;
  skin.n = n;
  skin.grain = normalize(cross(abs(n.z) < 0.9 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0), n));
  skin.along = polish;
  skin.across = polish;
  skin.gain = 1.0;
  skin.scratches = NO_SCRATCHES;
  return skin;
}


uniform sampler2D reliefColor;  // of what is on top, and its share of the scattered light, by half
uniform sampler2D reliefHeight; // idem, over the lowest point
varying vec4 vWindow;
varying vec4 vRange;
varying vec4 vTile;

/** Where to read the maps for what is above a point, and at which level. */
vec3 above(vec2 at, float blur) {
  float spread = max(1.0, blur / vWindow.w);
  // a blurred read stays inside its own map
  float margin = 0.75 * spread * vWindow.w / (2.0 * vWindow.z);
  vec2 uv = clamp((at - vWindow.xy) / (2.0 * vWindow.z) + 0.5, margin, 1.0 - margin);
  return vec3(vTile.xy + uv * vTile.zw, log2(spread));
}

float heightOver(vec2 at, float blur) {
  vec3 read = above(at, blur);
  return textureLod(reliefHeight, read.xy, read.z).r;
}

/** Whether something stands in front of a wall. All that an outer wall could meet is the blurred edge of the map, its own. */
float faced(vec2 wall, vec2 outward) {
  vec2 ahead = wall + 3.0 * outward;
  vec2 off = abs(ahead - vWindow.xy);
  return max(off.x, off.y) < vWindow.z ? smoothstep(0.02, 0.2, heightOver(ahead, 1.0)) : 0.0;
}

struct Met {
  float amount; // share of the light that is cut
  vec4 color;   // of what cuts it, and its share of the light that the watch scatters
  vec3 at;
  float steep;  // 0 for a flat face, 1 for a wall
  float sky;    // 1 out in the open, 0 at the bottom of the movement
};

/** What cuts a cone of light that leaves p along d. The map is read no finer than pixel, in millimetres. */
Met met(vec3 p, vec3 n, vec3 d, float cone, float pixel) {
  float side = vRange.x;
  // the map says nothing of a face that looks down
  float strength = vRange.w * smoothstep(-0.35, -0.05, n.z * side);
  if (abs(n.z) < 0.95) strength *= faced(p.xy, n.xy);
  if (strength <= 0.0) return Met(0.0, vec4(0.0), p, 0.0, 0.0);
  // off the surface, so that a wall does not cut its own light
  vec3 from = p + n * (pixel * (3.0 - 1.5 * abs(n.z)));
  float start = p.z * side - vRange.y;
  float height = from.z * side - vRange.y;
  float rise = d.z * side;
  float flatness = length(d.xy);
  // no part lies past the highest and the lowest point, and there is no ground under the watch
  float reach = min(REACH, rise > 0.0 ? (vRange.z - vRange.y - height) / max(rise, 1e-3) : (height - 0.05) / max(-rise, 1e-3));
  if (reach <= 0.0) return Met(0.0, vec4(0.0), p, 0.0, 0.0);

  float top = heightOver(from.xy, pixel);
  float roof = top;
  float over = top - height;
  // the light starts under a part, or in the open: each share has its own way to be cut
  float covered = smoothstep(0.0, 4.0 * pixel, over);
  float open = 1.0 - covered;
  float worst = 0.0;
  float amount = 0.0;
  float far = 0.0;
  float beneath = 0.0;
  float edge = 0.0;
  float t = 0.0;
  // a wide look takes in more at each step
  int steps = clamp(int(ceil(sqrt(reach / (2.0 * max(pixel, 0.15 * cone))))), 3, STEPS);
  for (int i = 1; i <= steps && open + covered > 0.02; i++) {
    float k = float(i) / float(steps);
    float next = reach * k * k;
    float stride = next - t;
    // a wide read would turn round edges into steps, and take in the wall that the light leaves
    float clear = mix((3.0 * pixel + next * dot(d, n)) / 1.6, REACH, abs(n.z));
    float blur = max(pixel, min(min(clear, 4.0 * pixel), max(next * cone, 0.5 * stride * flatness)));
    float nextTop = heightOver(from.xy + d.xy * next, blur);
    float nextOver = nextTop - height - rise * next;
    float soft = max(pixel, max(next * cone, 0.25 * stride * abs(rise)));
    float crossing = clamp(over / min(-1e-4, over - nextOver), 0.0, 1.0);
    // a cliff stands between two reads: a light that rises may pass over it, and one that goes down ends on its wall
    // or lands past its edge. It depends on where the edge is
    if (nextTop - top > 0.3 && (rise > 0.0 ? nextTop > height + rise * t : over < 0.0 && nextOver > 0.0)) {
      // a wide read sees it before the light gets there
      vec2 between = vec2(t, next + 2.0 * blur);
      vec2 gap = rise > 0.0 ? vec2(-0.5, 0.5) * (nextTop - top) : vec2(over, nextOver);
      for (int j = 0; j < 6 && between.y - between.x > pixel; j++) {
        float middle = 0.5 * (between.x + between.y);
        float level = rise > 0.0 ? 0.5 * (top + nextTop) : height + rise * middle;
        float above = heightOver(from.xy + d.xy * middle, pixel) - level;
        between = above > 0.0 ? vec2(between.x, middle) : vec2(middle, between.y);
        gap = above > 0.0 ? vec2(gap.x, above) : vec2(above, gap.y);
      }
      float edgeAt = mix(between.x, between.y, gap.x / (gap.x - gap.y));
      if (rise > 0.0) {
        nextOver = nextTop - height - rise * edgeAt;
        soft = max(pixel, edgeAt * cone);
      }
      crossing = (edgeAt - t) / stride;
    }
    // the surface that the light leaves does not cut it, however low it flies
    float under = smoothstep(-0.5 * soft, 0.5 * soft, nextOver) * smoothstep(0.0, pixel, nextTop - start - min(0.0, rise * next));

    // in the open, what rises above the light cuts it
    float cut = open * max(0.0, under - worst) / (1.001 - worst);
    amount += cut;
    far += cut * mix(t, next, crossing);
    open -= cut;
    if (open > covered) worst = max(worst, under);

    // light that comes out from under a part went past its edge, into the open or down onto a lower
    // part, or else the part itself cut it. A read across the edge gives a height where nothing is, so
    // nothing is said until two reads agree
    float past = smoothstep(0.2, 0.8, roof - nextTop);
    float falling = past * smoothstep(0.1, 0.5, abs(top - nextTop));
    if (past == 0.0) {
      roof = nextTop;
      edge = next;
    }
    float landed = past * (1.0 - smoothstep(0.0, 0.4, nextTop - height - rise * t));
    float left = covered * max(1.0 - under, landed) * (1.0 - falling);
    float free = left * past * (1.0 - under);
    float inside = left * (1.0 - past);
    covered -= left;
    open += free;
    amount += left - free;
    far += inside * t + (left - free - inside) * next;
    beneath += inside;

    t = next;
    top = nextTop;
    over = nextOver;
  }
  // what goes down from under a part and never comes out ends on something that the map cannot show: the
  // nearest thing that it does show is past the edge of that part
  if (rise < 0.0) {
    amount += covered;
    far += covered * (edge + 2.0 * pixel);
    beneath += covered;
  }
  if (amount < 0.002) return Met(0.0, vec4(0.0), p, 0.0, 0.0);
  far /= amount;
  vec3 at = from + d * far;
  float blur = max(2.0 * pixel, far * cone);
  vec2 along = d.xy / max(flatness, 1e-3);
  float hit = heightOver(at.xy, blur);
  // a floor stays level past the hit, a wall goes on rising
  float ahead = heightOver(at.xy + along * blur, blur);
  float rising = smoothstep(0.3, 1.5, (ahead - hit) / blur);
  float steep = max(rising, min(1.0, beneath / amount));
  // a wall has the colour of what stands past it, not of the ground at its foot
  vec3 read = above(at.xy + along * (blur * rising), blur);
  vec4 color = 2.0 * textureLod(reliefColor, read.xy, read.z);
  float sky = 1.0 - smoothstep(0.0, 1.6, heightOver(at.xy, 2.5) - hit);
  return Met(amount * strength, color, at, steep, sky);
}

${m5}
${u5}
/** Share of the light on the watch that its gold gets back from everywhere. */
const float SCATTERED = 0.2;
uniform vec3 eye; // in the frame of the watch

varying vec3 vAt;
varying vec3 vLocal;
varying vec3 vNormal;
varying vec4 vTurn;
varying vec4 vHome; // and scale
varying vec3 vBase;
varying vec4 vRim;
varying vec4 vKind;
varying vec2 vLook;
varying vec3 vFill; // light that falls on the watch from above, and that it scatters
varying float vPart;

/**
 * A ring is a true circle with straight walls. Its file has facets, and normals rounded to half a degree:
 * from one side of the case to the other, that is enough to break the edges of what it mirrors.
 */
vec3 wallNormal(vec3 at, vec3 rounded, vec3 facet) {
  float rise = facet.z * (dot(facet, rounded) < 0.0 ? -1.0 : 1.0) / length(facet);
  vec2 inward = normalize(at.xy);
  if (dot(inward, rounded.xy) < 0.0) inward = -inward;
  return vec3(inward * sqrt(max(0.0, 1.0 - rise * rise)), rise);
}

/** The film describes finishes with the bridges toward +Z. The file has the dial there. */
vec3 flip(vec3 v) {
  return vec3(-v.x, v.y, -v.z);
}

Skin skinOf(int finish, vec3 local, vec3 normal, float foot) {
  float up = normal.z < 0.0 ? -1.0 : 1.0;
  switch (finish) {
    case STRIPES: return stripes(local.xy + flip(vHome.xyz).xy, up, foot); // one set of bands across all bridges
    case PERLAGE: return perlage(local.xy, up, foot);
    case SUNBURST: return sunburst(local.xy, up, foot);
    case CIRCULAR: return circular(local.xy, up, foot, 0.035, 0.20);
    case BALANCE: return circular(local.xy, up, foot, 0.04, 0.14);
    case DOMED: if (abs(normal.z) > 0.985) return domed(local.xy, up, foot); break;
    case GUILLOCHE: return guilloche(local.xy, up, foot);
    case BRUSHED: return brushed(local.xy, up, foot);
    case BAND: return band(local, normal, foot);
  }
  return polished(normal, vRim.a);
}

/**
 * What a face meets along smooth_. A mirror hides the steps of the relief map in its own sharpness, and a frosted face
 * would show them: each of its grains looks twice, from a little aside, and too wide for a shade to have an edge.
 */
Met metAround(vec3 p, vec3 n, vec3 smooth_, vec3 r, vec3 e1, vec3 e2, bool frosted, float pixel) {
  const vec2 APART[2] = vec2[](vec2(0.35, 0.45), vec2(-0.35, -0.45));
  int looks = frosted ? 2 : 1;
  // each scratch would show the edges of what stands around at another place: seen together, they blur them
  float cone = (frosted ? 1.5 : 0.5) * (length(e1) + length(e2));
  vec2 own = 4.0 * (r - smooth_).xy;
  Met all = Met(0.0, vec4(0.0), vec3(0.0), 0.0, 0.0);
  for (int i = 0; i < looks; i++) {
    vec2 aside = frosted ? own + APART[i] : vec2(0.0);
    vec3 d = normalize(smooth_ + 0.9 * (e1 * aside.x + e2 * aside.y));
    Met one = met(p + vec3(0.6 * aside, 0.0), n, d, cone, pixel);
    all.amount += one.amount;
    all.color += one.amount * one.color;
    all.at += one.amount * one.at;
    all.steep += one.amount * one.steep;
    all.sky += one.amount * one.sky;
  }
  float amount = max(all.amount, 1e-4);
  return Met(all.amount / float(looks), all.color / amount, all.at / amount, all.steep / amount, all.sky / amount);
}

/** Where light goes on after the gold of the case, or after the back of a ruby. */
struct Bounce {
  float share;
  vec3 at;
  vec3 along;
  float blur;
};

/** The crown, the bow, the pendant and the flank mirror each other. */
Bounce goldAmongParts(int shape, vec3 r, float facing, float cone) {
  Seen seen = amongParts(shape, vAt, r, cone);
  vec3 along = reflect(r, seen.hit.n);
  // a round part shows a wide share of the room near its edge: as much as a pixel sees of it
  float blur = max(0.1, length(dFdx(along)) + length(dFdy(along)));
  return Bounce(seen.amount * smoothstep(0.05, 0.4, facing), vAt + r * seen.hit.t, along, blur);
}

/** Where r meets the dial, and the share of it that does. The further it is, the softer its edge in the polish. */
vec4 dialAlong(vec3 r, float cone) {
  vec4 dial = rowOf(DIAL_PART, PLACE);
  float way = (dial.z + DIAL_TOP * dial.w - vAt.z) / r.z;
  if (dial.w <= 0.0 || way <= 0.0) return vec4(0.0);
  vec3 at = vAt + r * way;
  float soft = 0.01 + cone * way;
  float share = 1.0 - smoothstep(-soft, soft, length(at.xy - dial.xy) - DIAL_RADIUS * dial.w);
  return vec4(at, share * rowOf(DIAL_PART, LOOK).x);
}

/** What a reflection meets before it gets to the light. */
struct Way {
  vec3 from;  // where it comes out of the case, if it started inside
  bool open;  // whether some of it does come out
  Met first;  // what the relief map knows of
  vec4 dial;  // a point of the dial, and its share
  Bounce gold;
};

Way wayOut(int shape, vec3 n, vec3 smooth_, float facing, vec3 r, vec3 e1, vec3 e2, bool frosted, bool isUnderHands) {
  float spread = length(e1) + length(e2);
  Way way = Way(vAt, true, Met(0.0, vec4(0.0), vAt, 0.0, 0.0), vec4(0.0), Bounce(0.0, vAt, r, 0.1));
  bool meets = shape == NONE && !isUnderHands; // whether the relief map knows what the ray meets
  float pixel = vWindow.w;
  float full = 1.0; // whether the dial and the movement are in the ring
  if (shape >= CROWN) {
    way.gold = goldAmongParts(shape, r, facing, 0.5 * spread);
  } else if (shape != NONE) {
    float side = shape == BEZEL || shape == FRONT ? 1.0 : -1.0;
    // the scratches of the satin wall blur the movement that it mirrors. The edge under the glass of the back is so thin
    // that it mirrors a mere line of it: a sharp one would be dashes
    if (shape == INSIDE || shape == BACK) pixel = max(pixel, 0.9);
    // the shapes are given with what they surround beneath them
    vec3 over = vec3(1.0, 1.0, side);
    vec3 from = (vLocal + vHome.xyz) * over;
    vec3 d = turned(vec4(-vTurn.xyz, vTurn.w), smooth_) * over;
    vec4 middle = rowOf(DIAL_PART, PLACE);
    vec3 apart = rowOf(int(round(vPart)), PLACE).xyz - vHome.xyz - middle.xyz + rowOf(DIAL_PART, HOME).xyz;
    full = middle.w * (1.0 - smoothstep(1.0, 10.0, length(apart)));
    // in a polished ring that stands alone, the walls across it would be hard patches in the middle of nothing
    Seen wall;
    if (isBrushedRing(shape)) wall = inBrushedRing(shape, from, d, length(e2), full);
    else wall = inRing(shape, from, d, full);
    if (wall.amount > 0.0) {
      vec3 at = vAt + smooth_ * (wall.hit.t * vHome.w);
      way.gold = Bounce(wall.amount, at, reflect(smooth_, turned(vTurn, wall.hit.n * over)), isBrushedRing(shape) ? 0.4 : 0.1);
    }
    // past the walls, the dial, or the movement that the relief map knows
    if (way.gold.share < 1.0 && d.z < 0.0) {
      if (side > 0.0) way.dial = dialAlong(smooth_, 1.25 * spread);
      float t = outOfRing(shape, from, d);
      way.open = way.dial.a < 1.0 && t < FAR;
      way.from += smooth_ * (t * vHome.w);
      meets = full > 0.0;
      n = vec3(0.0, 0.0, side);
    }
  }
  way.open = way.open && way.gold.share < 1.0;
  if (way.open && meets) way.first = metAround(way.from, n, smooth_, r, e1, e2, frosted, pixel);
  way.first.amount *= full;
  return way;
}

struct Reflection {
  vec3 seen;    // before the dial and the gold take their share
  vec3 bounced; // off the gold of the case, or off the back of a ruby
};

/** The lamps and the room at the end of each way: straight out, off what stands in the way, and off the gold or a ruby. */
Reflection reflection(Way way, vec3 r, vec3 e1, vec3 e2, bool isRuby) {
  Reflection mirror = Reflection(vBase * vFill * (0.5 * SCATTERED), vec3(0.0));
  for (int i = 0; i < 3; i++) {
    if (i == 0 ? !way.open : i == 1 ? way.first.amount <= 0.002 : way.gold.share <= 0.0 && !isRuby) continue;
    // what is met mirrors the lamps in turn when it lies flat, and mostly the room when it stands or lies deep
    vec3 along = i == 0 ? r : i == 1 ? vec3(r.xy, abs(r.z) * vRange.x) : way.gold.along;
    float blur = i == 1 ? 0.28 : way.gold.blur;
    vec3 light = lamps(
      i == 0 ? way.from : i == 1 ? way.first.at : way.gold.at,
      along,
      i == 0 ? e1 : vec3(blur, 0.0, 0.0),
      i == 0 ? e2 : vec3(0.0, blur, 0.0)
    );
    vec3 dark = room(along);
    if (i == 0) {
      mirror.seen = light + dark;
    } else if (i == 1) {
      float open = mix(1.0, 0.3, way.first.steep) * mix(0.35, 1.0, way.first.sky);
      // the movement lights the inside of the case, which lights it back
      vec3 given = light * open + dark * 1.2 + vFill * (max(vKind.w, way.first.color.a) * way.first.sky);
      mirror.seen = mix(mirror.seen, way.first.color.rgb * given, way.first.amount);
    } else {
      mirror.bounced = isRuby ? light : light + dark;
    }
  }
  return mirror;
}

/** Light that falls on a matt face, from the key lamp for a share of it. */
vec3 mattLight(vec3 p, vec3 n, float key) {
  vec3 light = vec3(0.0);
  for (int i = 0; i < LAMP_COUNT; i++) light += lit(i, p, n) * (i == 0 ? key : 1.0);
  return light;
}

/** Light that the dial gets back from the polished gold around it. */
const vec3 BEZEL_WALL = vec3(0.30, 0.19, 0.13);

/** A ruby seen by its polished face: a sharp reflection, then light that went to the back and returned. */
vec3 ruby(vec3 seen, vec3 glint, float light, vec3 into, float grazing) {
  const float DEPTH = 0.42;
  float mirror = mix(0.085, 1.0, grazing);
  float path = DEPTH / max(0.35, abs(into.z)) * 1.25;
  vec3 absorbed = exp(-vec3(0.55, 9.5, 5.2) * path);
  // the stone gathers light on the side away from the key lamp, as a lens does
  float gathered = clamp(1.0 - 1.4 * dot(normalize(lampAt[0] - vAt).xy, turned(vTurn, vLocal).xy), 0.6, 1.8);
  vec3 glow = vec3(0.40, 0.012, 0.06) * (light * 0.42 * (1.0 - exp(-3.0 * path)));
  vec3 inside = ((glint * 0.055 + 0.03) * absorbed * vec3(1.05, 0.85, 0.95) + glow) * gathered;
  return seen * mirror + inside * (1.0 - mirror);
}

/**
 * A graphics card writes out each call where it stands, and the first image waits for all that it wrote. So each light is
 * looked for in one place, whatever the surface.
 */
void main() {
  vec3 local = flip(vLocal);
  vec3 normal = normalize(flip(vNormal));
  vec3 across = dFdx(local);
  vec3 down = dFdy(local);
  float foot = max(1e-4, 0.5 * (length(across) + length(down)));
  int shape = shapeOf(int(round(vPart)), vLocal + vHome.xyz, vNormal);
  if (shape != NONE && shape < CROWN) normal = wallNormal(local, normal, cross(across, down));
  Skin skin = skinOf(isBrushedRing(shape) ? BAND : int(round(vKind.y)), local, normal, foot);

  // a curve narrower than a pixel spreads its reflection
  vec3 bendX = dFdx(normal);
  vec3 bendY = dFdy(normal);
  float bend = min(0.09, 0.25 * (dot(bendX, bendX) + dot(bendY, bendY)));

  vec3 v = normalize(eye - vAt);
  vec3 flat_ = turned(vTurn, flip(normal));
  vec3 n = turned(vTurn, flip(normalize(skin.n + tiltOf(skin.scratches))));
  float facing = dot(n, v);
  if (facing < 0.02) {
    n = normalize(n + v * (0.02 - facing));
    facing = dot(n, v);
  }
  vec3 t = turned(vTurn, flip(skin.grain));
  t = normalize(t - n * dot(t, n));
  vec3 b = cross(n, t);
  vec3 r = n * (2.0 * facing) - v;
  vec3 e1 = (n * dot(v, t) + t * facing) * (2.0 * sqrt(skin.along * skin.along + bend));
  vec3 e2 = (n * dot(v, b) + b * facing) * (2.0 * sqrt(skin.across * skin.across + bend));
  float k = 1.0 - facing;
  float grazing = k * k * k * k * k;

  int kind = int(round(vKind.x));
  bool isUnderHands = kind == VARNISH && flat_.z > -0.2;
  bool frosted = min(skin.along, skin.across) > 0.15;
  Way way = wayOut(shape, flat_, reflect(-v, flat_), facing, r, e1, e2, frosted, isUnderHands);
  // to the back of the stone, and out again
  vec3 into = refract(-v, flat_, 1.0 / 1.76);
  if (kind == RUBY) way.gold = Bounce(0.0, vAt, reflect(into, vec3(0.0, 0.0, 1.0)), 0.1);

  UnderHands under = UnderHands(vec2(0.0), 1.0);
  if (isUnderHands) under = underHands(vAt, r, 0.5 * (length(e1) + length(e2)));
  float others = mix(0.35, 1.0, under.key);

  // on a paint, in the heart of a ruby, or on the dial that a ring mirrors
  bool isDialSeen = way.dial.a > 0.0;
  vec3 matt = vec3(0.0);
  if (kind != METAL || isDialSeen) {
    vec3 face = isDialSeen ? vec3(0.0, 0.0, 1.0) : kind == RUBY ? flat_ : n;
    matt = mattLight(isDialSeen ? way.dial.xyz : vAt, face, under.key / others);
    if (kind != RUBY) matt += room(face);
  }

  Reflection mirror = reflection(way, r, e1, e2, kind == RUBY);
  vec3 seen = mix(mirror.seen, DIAL_COLOR * matt, way.dial.a);
  seen = mix(seen, vBase * (mirror.bounced + vFill * SCATTERED), way.gold.share);
  if (isUnderHands) seen = seen * ((1.0 - under.cut.x) * (1.0 - under.cut.y)) + BEZEL_WALL * under.cut.y;

  vec3 color;
  if (kind == RUBY) color = ruby(seen, mirror.bounced, luminance(matt), into, grazing);
  // a paint under a clear varnish: the mirror of a thick one is strong, but never more than all the light
  else if (kind == VARNISH) color = (vBase * matt * others + seen * mix(0.04 * vKind.z, min(1.0, vKind.z), grazing)) * skin.gain;
  else color = mix(vBase, vRim.rgb, grazing) * seen * skin.gain;
  // a part that is pointed out lights up in its own colour, however dark it is
  color += vBase * (0.6 * vLook.y / max(vBase.r, max(vBase.g, vBase.b)));

  gl_FragColor = vec4(color, vLook.x);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`,o9=`
void main() {
  gl_FragColor = vec4(1.0);
}
`,s9=`
${f5}
void main() {
  vec4 place = row(PLACE);
  bool there = place.w > 0.0 && row(LOOK).x > 0.5;
  vec3 at = place.xyz + turned(row(TURN), shaped() * place.w);
  gl_Position = there ? projectionMatrix * modelViewMatrix * vec4(at, 1.0) : OFF_STAGE;
}
`,c9=`
${f5}
${ix}
uniform vec3 surfaceBase[SURFACE_COUNT];
uniform vec4 surfaceKind[SURFACE_COUNT];
varying vec4 vTop;
varying float vBounce;
varying vec2 vInTile;

void main() {
  vec4 place = row(PLACE);
  vec4 look = row(LOOK);
  vec4 home = row(HOME);
  int surface = int(owner.y);
  int layer = int(home.w);
  vec4 window = layerWindow[layer];
  vec4 range = layerRange[layer];
  vec4 tile = tileOf(layer);
  vec3 at = place.xyz + turned(row(TURN), shaped() * place.w);
  // a part that fades, or goes away, sinks through the others: they come back to the light one after the other
  float there = look.x * look.w;
  float height = (at.z * range.x - range.y) * there;
  // the hands float over the dial, which has its own way to see them
  int hand = int(owner.x) - FIRST_HAND;
  // a varnish sends light everywhere: seen in the metal, it is brighter than its colour
  vTop = vec4(surfaceBase[surface] * (int(surfaceKind[surface].x) == VARNISH ? VARNISH_GLOW : 1.0), height);
  vBounce = surfaceKind[surface].w;
  vInTile = (at.xy - window.xy) / window.z;
  vec2 uv = tile.xy + (vInTile * 0.5 + 0.5) * tile.zw;
  bool drawn = place.w > 0.0 && there > 0.0 && (hand < 0 || hand >= HAND_COUNT);
  gl_Position = drawn ? vec4(uv * 2.0 - 1.0, 1.0 - 2.0 * height / (range.z - range.y), 1.0) : OFF_STAGE;
}
`,[l9,u9]=u(`balancier`).position,d9=c.indexOf(`cadran`),f9={BEZEL_PART:c.indexOf(`lunette`),BACK_PART:c.indexOf(`fond`),BAND_PART:c.indexOf(`carrure`),CROWN_PART:c.indexOf(`couronne`),BOW_PART:c.indexOf(`beliere`),DIAL_PART:d9,CRYSTAL_PART:c.indexOf(`glace`)},p9={PART_COUNT:o.length,LAMP_COUNT:4,LAYER_COUNT:10,SURFACE_COUNT:e5.length,METAL:hx.metal,RUBY:hx.ruby,VARNISH:hx.varnish,STRIPES:gx.stripes,PERLAGE:gx.perlage,SUNBURST:gx.sunburst,CIRCULAR:gx.circular,BALANCE:gx.balance,DOMED:gx.domed,GUILLOCHE:gx.guilloche,BRUSHED:gx.brushed,BAND:gx.band,RECESS:`vec2(${-l9}, ${u9})`,STEPS:12,REACH:`24.0`,VARNISH_GLOW:`2.0`,FIRST_HAND:v5,HAND_COUNT:3,...f9};function m9(e){let t=o.flatMap(({name:t,position:[n,r]},i)=>{let{min:a,max:o}=e.boxOf(t),s=Math.max(-a.x,o.x,-a.y,o.y);return i!==d9&&Math.hypot(n,r)+s<18.7?[i]:[]});return new Set(t)}var h9=1,g9=3,_9=class extends wo{#e;#t=new g7;#n=new o7;#r=new T7;#i={parts:{value:this.#t.texture}};#a=new b5(p9,this.#i);#o={...this.#i,surfaceBase:{value:e5.map(({base:e})=>new W(...e))},surfaceRim:{value:e5.map(({rim:e,polish:t})=>new ga(...e,t))},surfaceKind:{value:e5.map(({kind:e,finish:t,varnish:n,bounce:r})=>new ga(e,t,n,r))},eye:{value:new W},...this.#r.uniforms,...this.#a.uniforms,...this.#n.uniforms};#s=new Y(void 0,new ig({defines:p9,uniforms:{...this.#o,fading:{value:!1}},vertexShader:i9,fragmentShader:a9,blending:0}));#c=new Y(void 0,new ig({defines:p9,uniforms:this.#o,vertexShader:n9,fragmentShader:r9,depthWrite:!1,transparent:!0,blending:5,blendSrc:201,blendDst:203,blendSrcAlpha:201,blendDstAlpha:205}));#l;#u=new Y(void 0,new ig({defines:p9,uniforms:this.#o,glslVersion:`300 es`,vertexShader:c9,fragmentShader:`
layout(location = 0) out vec4 color;
layout(location = 1) out float height;
varying vec4 vTop;
varying float vBounce;
varying vec2 vInTile;

void main() {
  if (max(abs(vInTile.x), abs(vInTile.y)) > 1.0) discard;
  color = 0.5 * vec4(vTop.rgb, vBounce);
  height = vTop.a;
}
`,side:2,blending:0,toneMapped:!1}));#d=new Y(void 0,new ig({defines:p9,uniforms:this.#o,vertexShader:s9,fragmentShader:o9}));#f;#p=new Set;constructor(e,t){super(),this.#e=e,this.#f=t;let n={defines:p9,uniforms:{...this.#o,fading:{value:!0}},vertexShader:i9,transparent:!0},r=new Y(void 0,new ig({...n,fragmentShader:o9,colorWrite:!1})),i=new Y(void 0,new ig({...n,fragmentShader:a9}));this.#l=[r,i];for(let[e,t]of this.#l.entries())t.renderOrder=h9+e;this.#c.renderOrder=g9,this.#d.castShadow=!0,this.#d.customDepthMaterial=this.#d.material,this.#d.layers.set(1);for(let e of this.#m)e.frustumCulled=!1;this.#r.mesh=this.#u,this.add(this.#s,...this.#l,this.#c,this.#d),this.shape=t}get shape(){return this.#f}set shape(e){e!==this.#f&&this.#h(),this.#f=e,this.#p=m9(e);for(let t of[this.#s,...this.#l])t.geometry=e.metal;for(let t of[this.#u,this.#d])t.geometry=e.coarse;this.#c.geometry=e.glass,this.#a.shape=e}get looks(){return[this.#f.metal.id,...this.#e.flatMap(({look:e,wind:t})=>[e.opacity,e.glow,t])]}get states(){return[this.#f.coarse.id,...this.#e.flatMap(({state:e},t)=>[t,...e])]}async compile(e,t){await Promise.all([this.#r.compile(e),this.#a.compile(e,t)])}prepare(e,t,n){this.updateWorldMatrix(!0,!1),t.updateWorldMatrix(!0,!1);let r=this.matrixWorld.clone().invert(),i=dx(this.#e);this.#t.write(this.#e,i);let a=!e.properties.has(this);e.properties.get(this);for(let e of this.#l)e.visible=a||this.#e.some(({look:{opacity:e}})=>e>0&&e<1);let o=new W(0,0,1).transformDirection(this.matrixWorld).applyQuaternion(n.clone().invert());this.#n.set(r7(o,ux(this.#e)),n,r),this.#o.eye.value.setFromMatrixPosition(t.matrixWorld).applyMatrix4(r);let s={target:e.getRenderTarget(),color:e.getClearColor(new J),alpha:e.getClearAlpha()};e.setClearColor(0,0),this.#r.draw(e,t,r,this.#_(i),e=>this.#g(e,i)),this.#a.draw(e,t,this.#e,this.#f),e.setRenderTarget(s.target),e.setClearColor(s.color,s.alpha)}release(){this.#h();for(let{material:e}of this.#m)e.dispose();this.#t.dispose(),this.#r.dispose(),this.#a.dispose()}get#m(){return[this.#s,...this.#l,this.#u,this.#d,this.#c]}#h(){for(let e of[this.#f.metal,this.#f.glass,this.#f.coarse,this.#f.hands])e.dispose()}#g(e,t){let n=this.#e[d9],r=e>0&&n?.shown===!0&&n.look.opacity>=1&&t[d9]?.index===0,i=this.#e.flatMap(({state:e},n)=>{let{index:i=0,share:a=1}=t[n]??{};return[n,i,a,...r&&i===0&&this.#p.has(n)?e.slice(0,3):e]});return[this.#f.coarse.id,...i]}#_(e){let t=Array.from({length:10},()=>new bs),n=new bs;for(let[r,{shown:i,matrix:a}]of this.#e.entries()){let s=o[r]?.name;s!==void 0&&i&&t[e[r]?.index??0]?.union(n.copy(this.#f.boxOf(s)).applyMatrix4(a))}return t}},v9=e=>e instanceof Y;function y9(e){e.updateMatrixWorld(!0);let t=new Map(e.children.map(e=>[e.name,e]));return o.flatMap(({name:e},n)=>{let r=t.get(e);if(r===void 0)throw Error(`The model has no part named "${e}"`);let i=[];return r.traverse(e=>{v9(e)&&i.push(b9(n,e))}),i})}function b9(e,t){let{index:n,attributes:r}=t.geometry,{position:i,normal:a}=r;if(n===null||i===void 0||a===void 0)throw Error(`${t.name} is not an indexed mesh with normals`);let s=t.material;if(!(s instanceof fl))throw Error(`${t.name} has several materials`);let c=o[e]?.group===`aiguilles`?`bleu_aiguille`:s.name.replace(t5,``),l=Ex.indexOf(c);if(l<0&&c!==`saphir`)throw Error(`${t.name} is made of an unknown material, "${c}"`);return{part:e,surface:l<0?void 0:l,mesh:t,copy:s.name.endsWith(t5),position:i,normal:a,index:n}}function x9(e,t){return S9(t)-S9(e)}function S9({mesh:e}){let{z:t}=new bs().setFromObject(e).getCenter(new W);return Math.abs(t-C9)}var C9=-1.6;function w9(e){let t=e.reduce((e,{position:t})=>e+t.count,0),n=e.reduce((e,{index:t})=>e+t.count,0),r=new Float32Array(t*3),i=new Int8Array(t*4),a=new Uint8Array(t*4),s=new Uint32Array(n),c=new W,l=new G,d=u(`spiral`),[f,p]=d.position,m=0,h=0;for(let{part:t,surface:n,mesh:u,position:g,normal:_,index:v}of e){l.getNormalMatrix(u.matrixWorld);for(let e=0;e<v.count;e++)s[h++]=m+v.getX(e);for(let e=0;e<g.count;e++,m++){c.fromBufferAttribute(g,e).applyMatrix4(u.matrixWorld).toArray(r,m*3);let s=o[t]?.name===d.name?p7(c.x-f,c.y-p):0;a.set([t,n??0,Math.round(255*s)],m*4),c.fromBufferAttribute(_,e).applyMatrix3(l).normalize().multiplyScalar(127).round().toArray(i,m*4)}}let g=new nl;return g.setAttribute(`position`,new fc(r,3)),g.setAttribute(`normal`,new fc(i,4,!0)),g.setAttribute(`owner`,new fc(a,4)),g.setIndex(new fc(s,1)),g.boundingSphere=new yc(new W,1/0),g}function T9(e,t,n){let r=0,i=t.map(({position:e})=>(r+=e.count)-e.count),a=n.flatMap(({part:e,mesh:n,position:r,index:a})=>{let o=i[t.findIndex(t=>t.part===e&&t.position===r)];if(o===void 0)throw Error(`The copy ${n.name} does not share its points with a part`);return Array.from(a.array,e=>o+e)}),o=new nl;for(let[t,n]of Object.entries(e.attributes))o.setAttribute(t,n);return o.setIndex(new fc(Uint32Array.from(a),1)),o.boundingSphere=e.boundingSphere,o}function E9(e,t){let n=w9(e),r=n.getAttribute(`position`),i=new Float32Array(r.count*3),a=new W;for(let e=0;e<r.count;e++)a.fromBufferAttribute(r,e).sub(t).toArray(i,e*3);return{positions:i,indices:Uint32Array.from(n.getIndex()?.array??[])}}function eS(e){let t=y9(e),n=t.filter(({copy:e})=>!e),r=t.filter(({copy:e})=>e),i=new Map,a=new Map;for(let[e,{name:t,position:r}]of o.entries()){let o=E9(n.filter(t=>t.part===e),new W(...r));i.set(t,o),a.set(t,new bs().setFromArray(o.positions))}let s=n.filter(({surface:e})=>e!==void 0).toSorted(x9),c=w9(s),l=w9(n.filter(({surface:e})=>e===void 0)),u=w9(n.filter(({part:e})=>o[e]?.group===`aiguilles`)),d=T9(c,s,r);return{name:e.name,metal:c,coarse:d,glass:l,hands:u,shapeOf:e=>tS(i,e),boxOf:e=>tS(a,e)}}function tS(e,t){let n=e.get(t);if(n===void 0)throw Error(`Unknown part "${t}"`);return n}var nS={opacity:1,glow:0},rS=Math.PI/180,iS=class{pivot=new wo;home;look=nS;wind=0;#e;#t=P;#n=0;constructor({name:e,position:t,axis:n}){this.home=new W(...t),this.#e=new W(...n),this.pivot.name=e,this.#r()}get pose(){return this.#t}set pose(e){this.#t=e,this.#r()}set angle(e){e!==this.#n&&(this.#n=e,this.#r())}#r(){let e=this.#t;this.pivot.visible=e!==void 0,e!==void 0&&(this.pivot.position.set(...e.offset).add(this.home),this.pivot.quaternion.setFromAxisAngle(this.#e,(this.#n+e.turn)*rS))}get shown(){return this.pivot.visible&&this.look.opacity>0}get state(){let{position:e,quaternion:t,scale:n}=this.pivot;return this.shown?[...e,...t,n.x,this.look.opacity,this.wind]:[]}get shownAngle(){let{x:e,y:t,z:n,w:r}=this.pivot.quaternion,i=new W(e,t,n).dot(this.#e);return 2*Math.atan(i/r)/rS}get matrix(){return this.pivot.updateMatrix(),this.pivot.matrix}},aS=class{root=new wo;#e;#t;constructor(e){this.#e=new Map(o.map(e=>[e.name,new iS(e)]));let t=[...this.#e.values()];this.#t=new _9(t,eS(e)),this.root.name=`watch`,this.root.add(this.#t,...t.map(({pivot:e})=>e))}setModel(e){this.#t.shape=eS(e)}follow(e,t){for(let[n,r]of this.#e)r.pose=e.poseOf(n,t)}place(e,t){this.#n(e).pose=t}poseOf(e){return this.#n(e).pose}turn(e){for(let[t,n]of this.#e)n.angle=O(t,e);this.#n(`spiral`).wind=e.balance}show(e,t){for(let n of e)this.#n(n).look={...nS,...t}}hit({ray:e}){this.root.updateWorldMatrix(!0,!1);let t=e.clone().applyMatrix4(this.root.matrixWorld.clone().invert()),n=1/0,r;for(let[e,i]of this.#e){if(!i.pivot.visible||i.look.opacity<=0)continue;let a=oS(t.clone().applyMatrix4(i.matrix.clone().invert()),this.#t.shape.shapeOf(e),this.#t.shape.boxOf(e))?.applyMatrix4(i.matrix);if(a===void 0)continue;let o=a.distanceTo(t.origin);o>=n||(n=o,r={part:e,point:[a.x,a.y,a.z]})}return r}objectOf(e){return this.#n(e).pivot}shapeOf(e){return this.#t.shape.shapeOf(e)}centerOf(e){let{x:t,y:n,z:r}=this.#t.shape.boxOf(e).getCenter(new W).applyMatrix4(this.#n(e).matrix);return[t,n,r]}shownAngle(e){return this.#n(e).shownAngle}dispose(){this.#t.release(),this.root.removeFromParent()}#n(e){let t=this.#e.get(e);if(t===void 0)throw Error(`Unknown part "${e}"`);return t}};function oS(e,{positions:t,indices:n},r){if(!e.intersectsBox(r))return;let[i,a,o,s]=[new W,new W,new W,new W],c;for(let r=0;r<n.length;r+=3)i.fromArray(t,(n[r]??0)*3),a.fromArray(t,(n[r+1]??0)*3),o.fromArray(t,(n[r+2]??0)*3),e.intersectTriangle(i,a,o,!0,s)!==null&&(c===void 0||s.distanceToSquared(e.origin)<c.distanceToSquared(e.origin))&&(c=s.clone());return c}async function sS(e,{signal:t,onProgress:n,response:r}){let i=await(r??fetch(e,{signal:t??null}));if(!i.ok)throw Error(`${i.url} answered ${i.status}`);if(n===void 0||i.body===null)return i.arrayBuffer();let a=new Uint8Array(12),o=0,s=i.body.pipeThrough(new TransformStream({transform(e,t){o<a.length&&a.set(e.subarray(0,a.length-o),o),(o+=e.length)>=a.length&&n(o/new DataView(a.buffer).getUint32(8,!0)),t.enqueue(e)}}));return new Response(s).arrayBuffer()}async function cS(e){let{scene:t}=await new ib().setMeshoptDecoder(eb).parseAsync(e,``);return t}async function lS(e={}){let t=e.detail??`phone`,n=await cS(await sS(L[t],e));return n.name=t,e.signal?.throwIfAborted(),n}async function uS(e={}){return new aS(await lS(e))}var dS=500,fS=5e3,pS=50,mS=`▁▂▃▄▅▆▇█`,hS={phone:`téléphone`,desktop:`ordinateur`},gS=(e,t=0)=>e.toLocaleString(`fr`,{minimumFractionDigits:t,maximumFractionDigits:t}),_S=class{#e=[];add(e,t){this.#e=[...this.#e.filter(t=>e-t.at<fS),{at:e,milliseconds:t}]}toString(){let e=this.#e.map(({milliseconds:e})=>e);return e.length===0?`pas encore mesuré`:`${gS(e.reduce((e,t)=>e+t,0)/e.length,1)} ms, pire ${gS(Math.max(...e),1)}`}},vS=class{#e;#t=document.createElement(`pre`);#n=new _S;#r=new _S;#i=new _S;#a=[0];#o=0;#s;#c;#l=[];#u=``;constructor(e){this.#e=e,e.info.autoReset=!1,this.#t.style.cssText=`position: fixed; z-index: 9999; top: calc(env(safe-area-inset-top) + 4rem); left: .5rem; margin: 0;
      padding: .4rem .5rem; border-radius: .3rem; background: #000c; color: #fff; font: 11px/1.4 ui-monospace, monospace; pointer-events: none`,document.body.append(this.#t),document.addEventListener(`visibilitychange`,()=>this.#s=void 0),requestAnimationFrame(e=>this.#d(e)),setInterval(()=>this.#f(),dS)}start(){this.#e.info.reset()}see(e,t,n,{name:r,metal:i,glass:a}){let o=performance.now();this.#c??=o,this.#i.add(o,o-e),this.#l=[...this.#l.filter(e=>o-e<1e3),o];let{width:s,height:c}=this.#e.domElement,{triangles:l,calls:u}=this.#e.info.render,d=[i,a].reduce((e,{index:t})=>e+(t?.count??0),0);this.#u=[`qualité  ${n??`automatique`}`,`finesse  ${gS(this.#e.getPixelRatio(),2)} sur ${gS(t,2)}, ${s} × ${c}`,`modèle   ${hS[r]??r}, ${gS(d/3)} triangles`,`dessine  ${gS(l)} triangles, ${u} appels`].join(`
`)}seeCard(e){this.#r.add(performance.now(),e)}#d(e){let t=e-(this.#s??e);this.#s=e,t>0&&this.#n.add(e,t);let n=Math.floor(e/1e3),r=n===this.#o?this.#a.slice(0,-1):this.#a,i=n===this.#o?Math.max(this.#a.at(-1)??0,t):t;this.#a=[...r,i].slice(-40),this.#o=n,requestAnimationFrame(e=>this.#d(e))}#f(){let e=performance.now(),t=this.#a.map(e=>mS.charAt(Math.min(7,Math.floor(e/pS*8))));this.#t.textContent=[`montre   ${this.#l.filter(t=>e-t<1e3).length} images par seconde`,`page     ${String(this.#n)}`,`carte    ${String(this.#r)}`,`calcul   ${String(this.#i)}`,this.#u,`première image à ${gS((this.#c??e)/1e3,1)} s`,t.join(``)].join(`
`)}},yS=1e3/60,bS=1e3/30,xS=4,SS=class{#e=-1/0;due(e,t){return e-this.#e<(t?yS:bS)-xS?!1:(this.#e=e,!0)}},CS=42,wS=30,TS=8,ES=1.2,eC=.5,tC=8,nC=class{#e=1;#t=[];#n=0;#r=6;get share(){return this.#e}see(e){if(this.#t.push(e),this.#t.length<TS)return;let t=this.#t.toSorted((e,t)=>e-t)[TS/2]??e;this.#t=[],this.#n=t>CS?0:this.#n+1,t>CS&&this.#e>eC?(this.#e=Math.max(eC,this.#e*Math.sqrt(wS/t)),this.#r*=2):this.#n>=this.#r&&(this.#e=Math.min(1,this.#e*ES),this.#n=0)}};async function rC(e){let t=e.getContext();if(!(t instanceof WebGL2RenderingContext))return;let n=t.fenceSync(t.SYNC_GPU_COMMANDS_COMPLETE,0);if(n===null)return;t.flush();let r=performance.now();return new Promise(e=>{let i=()=>{let a=t.getSyncParameter(n,t.SYNC_STATUS);a===t.SIGNALED?(t.deleteSync(n),e(performance.now()-r)):a===null?e(void 0):setTimeout(i,2)};setTimeout(i,tC)})}var iC=`vec3 CustomToneMapping( vec3 color ) { return color; }`,aC=`
vec3 CustomToneMapping(vec3 color) {
  const mat3 INSET = mat3(
    0.842479062253094, 0.0423282422610123, 0.0423756549057051,
    0.0784335999999992, 0.878468636469772, 0.0784336,
    0.0792237451477643, 0.0791661274605434, 0.879142973793104);
  const mat3 OUTSET = mat3(
    1.19687900512017, -0.0528968517574562, -0.0529716355144438,
    -0.0980208811401368, 1.15190312990417, -0.0980434501171241,
    -0.0990297440797205, -0.0989611768448433, 1.15107367264116);
  vec3 x = max(INSET * (color * toneMappingExposure), 1e-10);
  x = clamp((log2(x) + 12.47393) / 16.499999, 0.0, 1.0);
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  vec3 y = 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
  y = clamp(OUTSET * y, 0.0, 1.0);
  y = 0.5 + (y - 0.5) * 1.10;
  y = clamp(mix(vec3(dot(y, vec3(0.2126, 0.7152, 0.0722))), y, 1.22), 0.0, 1.0);
  return mix(pow((y + 0.055) / 1.055, vec3(2.4)), y / 12.92, lessThanEqual(y, vec3(0.04045)));
}
`;function oC(){let e=X.tonemapping_pars_fragment;if(!e.includes(aC)){if(!e.includes(iC))throw Error(`This version of three.js has no room for a custom tone mapping`);X.tonemapping_pars_fragment=e.replace(iC,aC)}}var sC=({id:e,matrixWorld:t})=>[e,...t.elements];function cC(e,t){let n=[];return e.traverseVisible(e=>{n.push(...t(e))}),n}var lC=e=>cC(e,e=>[...sC(e),...e instanceof _9?e.looks:[]]),uC=e=>cC(e,e=>[...e.castShadow?sC(e):[],...e instanceof _9?e.states:[]]),dC=r7(n7),[fC]=dC.lamps,pC=new W(0,0,1),mC=8;function hC(e,{lamps:t,room:n}){let r=new as;r.background=new J(...n.high);let i=new vh(2,2),a=t.map(({at:e,toward:t,up:n,half:a,color:o,power:s})=>{let c=new su({color:new J(...o).multiplyScalar(s),side:2}),l=new Y(i,c);return l.matrixAutoUpdate=!1,l.matrix.lookAt(new W(...e),new W(...t),new W(...n)).scale(new W(a[0],a[1],1)).setPosition(...e),r.add(l),c}),o=new yv(e),s=o.fromScene(r,.03,1,300);o.dispose(),i.dispose();for(let e of a)e.dispose();return s}function gC(e){let t=!1;return e.traverse(e=>{t||=e instanceof Y&&!(e.parent instanceof _9)}),t}var _C=class{quality;#e;#t;#n;#r=new ea;#i=new SS;#a=new nC;#o;#s=0;#c=0;#l=!1;#u=0;#d=0;#f=new mx;#p=new mx;#m;constructor(e,t,{shadows:n=!0}={}){this.#e=e,this.#t=t,oC(),e.toneMapping=5,e.toneMappingExposure=1.06,e.shadowMap.type=1,e.shadowMap.enabled=n,this.#n=new d1(new J(...fC.color),1.4),this.#n.position.set(...fC.at);let{shadow:r}=this.#n;r.mapSize.set(1024,1024),r.radius=4,r.bias=-.0012,r.normalBias=.04,Object.assign(r.camera,{left:-52,right:52,top:52,bottom:-52,near:10,far:200}),r.camera.layers.enable(1),r.autoUpdate=!1,this.#n.castShadow=n,t.add(this.#n),new URLSearchParams(location.search).has(`mesure`)&&(this.#o=new vS(e))}async prepare(e){this.#_();let t=this.#g.map(t=>t.compile(this.#e,e));await Promise.all([...t,this.#e.compileAsync(this.#t,e)]);for(let e of this.#e.info.programs??[])e.getUniforms()}async finish(){await rC(this.#e)}set azimuth(e){let t=H.degToRad(e);this.#r.setFromAxisAngle(pC,t),this.#t.environmentRotation.set(0,0,t),this.#n.position.set(...fC.at).applyQuaternion(this.#r)}catchLight(e,t,n){let r=new W(0,0,1).transformDirection(t.root.matrixWorld);return a7(this.#r,r,e,new W().setFromMatrixPosition(n.matrixWorld))}due(e,t){return this.#i.due(e,t)}still(e,t=[]){this.#t.updateMatrixWorld(),e.updateWorldMatrix(!0,!1);let{toneMappingExposure:n,properties:r}=this.#e;return this.#f.recognizes([...this.#e.getSize(new U),n,...this.#r,...e.matrixWorld.elements,...e.projectionMatrix.elements,...lC(this.#t),...t])&&r.has(this)&&this.#e.getPixelRatio()===this.#c}render(e){this.#d=0,this.#h(e,this.quality===void 0?this.#a.share:1),this.#b()}rest(e){this.#d++,this.#d===mC&&this.#c<this.#s&&this.#h(e,1)}#h(e,t){let n=performance.now();this.#o?.start(),this.#_(),this.#y(t);let r=this.#g;for(let t of r)t.prepare(this.#e,e,this.#r);this.#v(),this.#e.render(this.#t,e),this.#e.properties.get(this);for(let{shape:e}of r)this.#o?.see(n,this.#s,this.quality,e)}get#g(){let e=[];return this.#t.traverseVisible(t=>{t instanceof _9&&e.push(t)}),e}#_(){!this.#e.properties.has(this.#m)&&gC(this.#t)&&(this.#m=hC(this.#e,dC),this.#t.environment=this.#m.texture)}#v(){if(!this.#n.castShadow)return;this.#t.updateMatrixWorld();let{shadow:e,position:t}=this.#n;e.needsUpdate=!(this.#p.recognizes([...t,...uC(this.#t)])&&this.#e.properties.has(e.map))}#y(e){let t=this.#e.getPixelRatio();t!==this.#c&&(this.#s=t),this.#c=this.#s*e,this.#c!==t&&this.#e.setPixelRatio(this.#c)}async#b(){let e=performance.now(),t=e-this.#u;if(this.#u=e,this.#l)return;this.#l=!0;let n=await rC(this.#e);this.#l=!1,n!==void 0&&(this.#o?.seeCard(n),this.quality===void 0&&this.#a.see(Math.min(n,t)))}dispose(){this.#t.environment=null,this.#t.remove(this.#n),this.#n.dispose(),this.#m?.dispose()}};function vC(e){switch(e.kind){case`place`:return e.receives===!0?void 0:`Prenez la pièce et cherchez sa place sans lâcher. Quand elle s’y arrête, lâchez.`;case`tighten`:return e.beats===!0?`Appuyez n’importe où sans lâcher. Relâchez dès que la vis ne tourne plus, avant que le balancier faiblisse.`:`Appuyez n’importe où sans lâcher. Relâchez dès que la vis ne tourne plus.`;case`oil`:return`Appuyez n’importe où sans lâcher. Relâchez juste avant que la goutte touche le bord du creux.`;case`press`:return`Appuyez n’importe où sans lâcher. Relâchez dès que l’aiguille ne descend plus.`;case`close`:return`Appuyez sur le bord et faites-en le tour, jusqu’au clac.`;case`wind`:return`Faites rouler la couronne de droite à gauche. Trois tours suffisent.`}}var yC=(...e)=>({kind:`place`,id:e[0],label:u(e[0]).label,parts:e}),bC=(e,...t)=>t.map(t=>({kind:`tighten`,id:t,part:t,bridge:e})),xC=(...e)=>e.map(e=>({kind:`tighten`,id:e,part:e})),SC=(e,t,n)=>({kind:`oil`,id:`huile_${t}`,part:t,grade:e,pivot:n}),CC=.9,wC=(e,t)=>({kind:`press`,id:`chasser_${e}`,part:e,from:CC,words:t}),TC=(e,t)=>({kind:`aim`,id:`viser_${e}`,part:e,from:CC,words:t}),EC=.56,ew=(e,...t)=>({kind:`close`,id:`fermer_${t[0]}`,parts:t,from:EC,words:e}),tw=.29,nw=.29,rw=[`pont_rouage`,`chaton_centre`,`rubis_centre_haut`,`chaton_moyenne`,`rubis_moyenne_haut`,`chaton_seconde`,`rubis_seconde_haut`,`chaton_echappement`,`rubis_echappement_haut`],iw=[`balancier`,`vis_balancier_01`,`vis_balancier_02`,`vis_balancier_03`,`vis_balancier_04`,`vis_balancier_05`,`vis_balancier_06`,`vis_balancier_07`,`vis_balancier_08`,`vis_balancier_09`,`vis_balancier_10`,`plateau`,`ellipse`,`virole`,`spiral`,`coq`,`amortisseur_haut`,`rubis_balancier_haut`,`contre_pivot_haut`,`ressort_amortisseur_haut`,`porte_piton`,`piton`,`raquette`],aw=5,ow=e=>[{...yC(...iw),proud:aw},{kind:`lower`,id:`descendre_balancier`,parts:iw,from:aw,words:e}],sw=[`platine`,`rubis_centre_bas`,`rubis_moyenne_bas`,`rubis_seconde_bas`,`rubis_echappement_bas`,`rubis_ancre_bas`,`amortisseur_bas`,`rubis_balancier_bas`,`contre_pivot_bas`,`ressort_amortisseur_bas`,`pignon_remontoir`,`pignon_coulant`,`tige_remontoir`,`couronne`,`renvoi`,`renvoi_intermediaire`,`bascule`,`ressort_bascule`,`tirette`,`vis_tirette`,`sautoir_tirette`,`vis_sautoir`],cw=[{id:`train`,title:`Le rouage`},{id:`bridges`,title:`Les ponts`},{id:`winding`,title:`Le remontoir`},{id:`heart`,title:`Le cœur`},{id:`motion`,title:`La minuterie`},{id:`dial`,title:`Le posage`},{id:`case`,title:`L’emboîtage`},{id:`timing`,title:`Le contrôle`}],lw=[{id:`echappement`,stage:`train`,title:`La roue d’échappement`,todo:`Prenez-la sur le plateau, amenez-la sur son contour doré, puis lâchez.`,why:`Quinze dents en forme de crochet. Elle laissera filer la force par petits coups : ce sera le tic-tac.`,gestures:[yC(`roue_echappement`)],after:[]},{id:`moyenne`,stage:`train`,title:`La roue moyenne`,todo:`Posez-la sur son contour doré.`,why:`Quatre roues vont transmettre la force, de la plus lente à la plus vive. Celle-ci fait huit tours par heure.`,gestures:[yC(`roue_moyenne`)],after:[]},{id:`centre`,stage:`train`,title:`La roue de centre`,todo:`Posez-la au milieu, sur son contour doré.`,why:`Un tour par heure, tout juste : elle portera l’aiguille des minutes.`,gestures:[yC(`roue_centre`)],after:[`moyenne`],notYet:`Pas encore : la roue de centre passe par-dessus la roue moyenne. Posez d’abord la moyenne.`},{id:`seconde`,stage:`train`,title:`La roue de seconde`,todo:`Posez-la sur son contour doré, entre ses voisines.`,why:`Un tour par minute : elle portera la petite seconde.`,gestures:[yC(`roue_seconde`)],after:[`centre`,`echappement`],notYet:`Pas encore : la roue de seconde passe par-dessus la roue de centre et la roue d’échappement.`},{id:`barillet`,stage:`bridges`,title:`Le barillet`,todo:`Posez cette boîte dentée sur son contour doré.`,why:`Un long ressort est enroulé dedans. Toute l’énergie de la montre est là.`,gestures:[{...yC(`tambour_barillet`,`ressort_moteur`,`arbre_barillet`,`couvercle_barillet`),label:`Barillet`}]},{id:`pont-barillet`,stage:`bridges`,title:`Le pont de barillet`,todo:`Posez-le sur son contour doré.`,why:`Un pont tient les pièces par le dessus, comme un couvercle.`,gestures:[yC(`pont_barillet`)]},{id:`vis-barillet`,stage:`bridges`,title:`Ses trois vis`,todo:`Appuyez sur une vis sans lâcher. Relâchez quand l’arc entre dans la zone dorée.`,why:`Forcez, et le pas de vis s’arrache : le pont ne tient plus à plat, l’axe frotte, la montre retarde.`,gestures:bC(`pont de barillet`,`vis_pont_barillet_1`,`vis_pont_barillet_2`,`vis_pont_barillet_3`)},{id:`pont-rouage`,stage:`bridges`,title:`Le pont de rouage`,todo:`Posez-le sur les quatre roues, sur son contour doré.`,why:`Quatre axes doivent trouver leurs quatre rubis. C’est un des gestes les plus délicats du mouvement.`,gestures:[{...yC(...rw),proud:nw},{kind:`seat`,id:`axes_rouage`,parts:rw,from:nw,pivots:[{wheel:`roue_centre`,jewel:`rubis_centre_haut`},{wheel:`roue_moyenne`,jewel:`rubis_moyenne_haut`},{wheel:`roue_seconde`,jewel:`rubis_seconde_haut`},{wheel:`roue_echappement`,jewel:`rubis_echappement_haut`}],words:{todo:`Sous la loupe, poussez le bout d’acier jusqu’au trou de son rubis.`,why:`Gardez le doigt à côté, l’acier le suit. On tient le pont à peine, on bouge les roues. Au quatrième axe, il descend d’un coup à sa place.`}}]},{id:`essai-rouage`,stage:`bridges`,title:`L’essai du rouage`,todo:`Lancez le barillet du bout des brucelles, ces pinces fines : glissez dessus, d’un geste vif.`,why:`Tout doit tourner d’un même élan : les axes sont bien entrés dans leurs rubis. On ne serre qu’après.`,gestures:[{kind:`spin`,id:`essai_rouage`}]},{id:`vis-rouage`,stage:`bridges`,title:`Les vis du pont de rouage`,todo:`Serrez les trois vis : appuyez sans lâcher, relâchez dans la zone dorée.`,why:`Toutes trois sont déjà vissées à moitié : en bloquer une d’abord ferait pencher le pont, et coincerait les axes.`,gestures:bC(`pont de rouage`,`vis_pont_rouage_1`,`vis_pont_rouage_2`,`vis_pont_rouage_3`)},{id:`huile-epaisse`,stage:`bridges`,title:`L’huile épaisse`,todo:`Appuyez sur le rubis sans lâcher : la goutte grossit. Relâchez dans la zone dorée.`,why:`Ces deux roues sont lentes et appuient fort : huile épaisse. Le rubis tient l’axe, l’huile le laisse glisser.`,gestures:[SC(`thick`,`rubis_centre_haut`,`roue de centre`),SC(`thick`,`rubis_moyenne_haut`,`roue moyenne`)]},{id:`huile-fine`,stage:`bridges`,title:`L’huile fine`,todo:`Appuyez sur le rubis sans lâcher : la goutte vient vite. Relâchez dans la zone dorée.`,why:`Ces deux-là sont légères et rapides : l’huile épaisse les freinerait. Trop grosse, la goutte s’étale et quitte le pivot.`,gestures:[SC(`thin`,`rubis_seconde_haut`,`roue de seconde`),SC(`thin`,`rubis_echappement_haut`,`roue d’échappement`)]},{id:`couronne`,stage:`winding`,title:`La roue de couronne`,todo:`Posez-la sur son contour doré.`,why:`Quand vous remonterez la montre, cette roue recevra l’effort de vos doigts.`,gestures:[yC(`roue_couronne`,`bague_couronne`),{kind:`tighten`,id:`vis_couronne`,part:`vis_couronne`,leftHanded:!0,words:{todo:`Serrez sa vis : relâchez dans la zone dorée.`,why:`Deux traits fins sur sa tête : elle se serre à l’envers. Une vis ordinaire finirait par se desserrer, à force de remonter la montre.`}}]},{id:`cliquet`,stage:`winding`,title:`Le cliquet et son ressort`,todo:`Posez le ressort, puis le cliquet contre lui. Serrez ensuite leurs deux vis.`,why:`Le ressort pousse le cliquet, qui tombera entre les dents du rochet et l’empêchera de repartir en arrière.`,gestures:[yC(`ressort_cliquet`),yC(`cliquet`),...xC(`vis_ressort_cliquet`,`vis_cliquet`)]},{id:`rochet`,stage:`winding`,title:`Le rochet`,todo:`Posez-le au-dessus du barillet, sur son contour doré.`,why:`Remonter une montre, c’est faire tourner cette roue : elle enroule le ressort.`,gestures:[{...yC(`rochet`),proud:tw,askew:!0},{kind:`fit`,id:`carre_rochet`,part:`rochet`,from:tw,words:{todo:`Tournez-le un peu, d’un côté ou de l’autre : son trou carré tombera sur l’axe carré.`,why:`Rond dans rond, il tournerait dans le vide. Carré dans carré, il entraîne l’axe, et l’axe enroule le ressort.`}},{kind:`tighten`,id:`vis_rochet`,part:`vis_rochet`,words:{todo:`Serrez sa vis : relâchez dans la zone dorée.`,why:`Le bruit quand on remonte une montre ? Le cliquet qui saute d’une dent du rochet à l’autre.`}}]},{id:`rouage-file`,stage:`winding`,title:`Le rouage file`,todo:`Donnez un tour de couronne, de droite à gauche, et regardez les roues.`,why:`Rien ne retient encore le ressort : elles filent d’un coup. Si elles reculent un peu à la fin, rien ne frotte.`,gestures:[{kind:`letRun`,id:`rouage_file`,teeth:17}]},{id:`ancre`,stage:`heart`,title:`L’ancre`,todo:`Posez-la tout près de la roue d’échappement, sur son contour doré.`,why:`Elle retient la roue, la laisse passer, la retient encore : cinq fois par seconde.`,gestures:[yC(`ancre`,`palette_entree`,`palette_sortie`)]},{id:`pont-ancre`,stage:`heart`,title:`Le pont d’ancre`,todo:`Posez-le sur l’ancre, puis serrez ses deux vis dans la zone dorée.`,why:`Il tient une pièce plus légère qu’un grain de riz. Ici surtout, pas trop fort.`,gestures:[yC(`pont_ancre`,`rubis_ancre_haut`),...bC(`pont d’ancre`,`vis_pont_ancre_1`,`vis_pont_ancre_2`)]},{id:`armer`,stage:`heart`,title:`Armer le ressort`,todo:`Faites rouler la couronne de droite à gauche, jusqu’à ce que l’arc soit plein.`,why:`Trois tours suffisent. La force arrive jusqu’à l’ancre, qui la retient. Il ne manque plus qu’un cœur.`,gestures:[{kind:`wind`,id:`armer`,teeth:51}]},{id:`tic-tac`,stage:`heart`,title:`Le premier tic-tac`,todo:`Poussez la fourchette de l’autre côté : elle saute. Ramenez-la, et recommencez.`,why:`À chaque saut, la roue avance d’une demi-dent. Le balancier fera ce geste à votre place, cinq fois par seconde.`,gestures:[{kind:`rock`,id:`tic_tac`}]},{id:`balancier`,stage:`heart`,title:`Le balancier`,todo:`Amenez-le sur son contour doré et lâchez.`,why:`C’est le cœur : il changera de sens cinq fois par seconde.`,gestures:ow({todo:`Glissez vers le bas, lentement, en plusieurs fois s’il le faut.`,why:`Ses pivots sont à peine plus gros qu’un cheveu : un choc les marque.`})},{id:`vis-coq`,stage:`heart`,title:`La vis du coq`,todo:`Appuyez sans lâcher, les yeux sur le balancier. Relâchez dans la zone dorée, ou dès qu’il faiblit.`,why:`Le coq est le pont du balancier. Bien serré, il ne lui prend rien. S’il pince un pivot, le balancier s’essouffle aussitôt : c’est l’alarme.`,gestures:[{kind:`tighten`,id:`vis_coq`,part:`vis_coq`,bridge:`coq`,beats:!0}]},{id:`repere`,stage:`heart`,title:`Le repère`,todo:`Les tics en bleu, les tacs en rouge. Faites rouler la molette jusqu’à ce qu’ils ne fassent qu’une ligne, puis validez.`,why:`Deux lignes écartées : la montre boite. Le tic et le tac doivent durer autant l’un que l’autre.`,gestures:[{kind:`beat`,id:`repere`}]},{id:`reglage`,stage:`heart`,title:`Le réglage`,todo:`Faites rouler la molette jusqu’à ce que la ligne soit bien à plat, puis validez.`,why:`La ligne monte : la montre avance. Elle descend : elle retarde. La raquette raccourcit ou allonge le spiral, ce fin ressort.`,gestures:[{kind:`regulate`,id:`reglage`}]},{id:`retourner`,stage:`motion`,title:`L’autre face`,todo:`Retournez le mouvement : appuyez et glissez d’un bord à l’autre.`,why:`Le moteur est fini. De ce côté, on affiche l’heure.`,gestures:[{kind:`turnOver`,id:`retourner`}]},{id:`chaussee`,stage:`motion`,title:`La chaussée`,todo:`Posez ce petit tube au centre, sur son contour doré.`,why:`Elle serre l’axe de la roue de centre et tourne avec lui. Elle ne glisse que lorsqu’on met la montre à l’heure.`,gestures:[yC(`chaussee`)]},{id:`minuterie`,stage:`motion`,title:`La roue de minuterie`,todo:`Posez-la à côté de la chaussée, sur son contour doré.`,why:`Elle ralentit le mouvement en deux temps, pour passer des minutes aux heures.`,gestures:[yC(`roue_minuterie`)]},{id:`heures`,stage:`motion`,title:`La roue des heures`,todo:`Posez-la par-dessus la chaussée, sur son contour doré.`,why:`Douze fois plus lente que la chaussée : elle portera l’aiguille des heures.`,gestures:[yC(`roue_heures`)]},{id:`cadran`,stage:`dial`,title:`Le cadran`,todo:`Posez-le sur son contour doré, puis serrez les deux petites vis du bord.`,why:`Deux pieds, dessous, entrent dans la platine, le plancher de la montre. Les vis les retiennent par le côté.`,gestures:[yC(`cadran`),...xC(`vis_cadran_1`,`vis_cadran_2`)]},{id:`aiguille-heures`,stage:`dial`,title:`L’aiguille des heures`,todo:`Posez-la au centre du cadran, sur son contour doré.`,why:`Elle fait le tour du cadran en douze heures. Son trou va se serrer sur le tube de la roue des heures, juste dessous.`,gestures:[{...yC(`aiguille_heures`),proud:CC,askew:!0},TC(`aiguille_heures`,{todo:`Appuyez et glissez de côté pour la tourner. Lâchez quand elle vise le milieu du XII.`,why:`Un peu de travers, et elle ne tomberait plus jamais juste sur son chiffre.`}),wC(`aiguille_heures`,{todo:`Appuyez sur son centre sans lâcher : elle descend. Relâchez dans la zone dorée.`,why:`Trop basse, elle frotte sur le cadran. Sur cette montre, il faut un demi-millimètre d’espace.`})]},{id:`aiguille-minutes`,stage:`dial`,title:`L’aiguille des minutes`,todo:`Posez-la par-dessus, sur son contour doré.`,why:`Elle fait un tour par heure, et passe au-dessus de l’autre vingt-deux fois par jour.`,gestures:[{...yC(`aiguille_minutes`),proud:CC,askew:!0},TC(`aiguille_minutes`,{todo:`Glissez de côté pour la tourner, et lâchez quand elle aussi vise le milieu du XII.`,why:`À midi, les deux aiguilles doivent se retrouver l’une sur l’autre. C’est de là qu’elles partent.`}),wC(`aiguille_minutes`,{todo:`Appuyez sur son centre sans lâcher. Relâchez dans la zone dorée.`,why:`Un des passages les plus serrés de la montre : un dixième de millimètre entre elle et l’aiguille des heures.`})]},{id:`aiguille-seconde`,stage:`dial`,title:`La petite seconde`,todo:`Posez-la au centre du petit cadran, sur son contour doré.`,why:`La plus fine, et la seule qu’on voie bouger. Son axe tourne déjà, et rien ne l’arrête : inutile de viser le 60.`,gestures:[{...yC(`aiguille_seconde`),label:`Petite seconde`,proud:CC},wC(`aiguille_seconde`,{todo:`Appuyez sur son centre sans lâcher. Relâchez dans la zone dorée.`,why:`Trop basse, elle frotte sur le petit cadran, et la montre retarde.`})]},{id:`verification-jeux`,stage:`dial`,title:`La vérification des jeux`,todo:`Faites rouler la couronne de droite à gauche, jusqu’à ce que l’aiguille des heures ait fait le tour du cadran.`,why:`Le jeu est l’espace entre les aiguilles. La couronne, tirée d’un cran, les mène. De midi à minuit, rien ne doit se toucher.`,gestures:[{kind:`check`,id:`verifier_jeux`}]},{id:`sortir-tige`,stage:`case`,title:`La tige, dehors`,todo:`Tirez la couronne vers le haut.`,why:`On l’ôte le temps de faire entrer le mouvement dans la boîte. À l’atelier, on desserre d’abord la petite vis qui la retient.`,gestures:[{kind:`pull`,id:`sortir_tige`,parts:[`tige_remontoir`,`couronne`]}]},{id:`emboiter`,stage:`case`,title:`L’emboîtage`,todo:`Amenez le mouvement au-dessus de la boîte, puis lâchez.`,why:`La boîte le protège. Il doit y entrer droit, sans toucher les bords.`,gestures:[{...yC(`carrure`,`beliere`),label:`Mouvement`,receives:!0}]},{id:`remettre-tige`,stage:`case`,title:`La tige, en place`,todo:`Enfoncez la couronne vers le bas. Si elle bute, faites-la rouler un peu, jusqu’au clic.`,why:`Elle passe par le col de la boîte. À l’atelier, on resserre ensuite la petite vis qui la retient.`,gestures:[{kind:`push`,id:`remettre_tige`,parts:[`tige_remontoir`,`couronne`]}]},{id:`poussieres`,stage:`case`,title:`La chasse aux poussières`,todo:`Promenez la lumière sur le cadran. Dès qu’un grain brille, touchez-le pour le souffler.`,why:`Un seul grain sous la glace peut finir dans les roues, et les freiner.`,gestures:[{kind:`dust`,id:`poussieres`}]},{id:`lunette`,stage:`case`,title:`La lunette et sa glace`,todo:`Posez-les sur la boîte, sur leur contour doré.`,why:`La lunette est le cercle qui tient la glace. Dessous, le cadran sera à l’abri.`,gestures:[{...yC(`lunette`,`glace`),label:`Lunette et glace`,proud:EC},ew({todo:`Appuyez sur le contour doré et faites-en le tour, jusqu’au clac.`,why:`Elle n’a pas de vis : son bord entre en force, point par point. Sur le métal, jamais sur la glace.`},`lunette`,`glace`)]},{id:`fixage`,stage:`case`,title:`Les vis de fixage`,todo:`Serrez-les : relâchez dans la zone dorée.`,why:`Elles tiennent le mouvement dans la boîte. Il ne doit plus bouger.`,gestures:[{kind:`turnOver`,id:`retourner_boite`,words:{todo:`Retournez la montre : appuyez et glissez d’un bord à l’autre.`,why:`Ces deux vis se serrent par l’arrière, avant de poser le fond.`}},...xC(`vis_fixage_1`,`vis_fixage_2`)]},{id:`fond`,stage:`case`,title:`Le fond`,todo:`Posez-le sur la boîte, sur son contour doré.`,why:`Lui aussi a sa glace : on verra battre le balancier.`,gestures:[{...yC(`fond`,`glace_fond`),label:`Fond`,proud:EC},ew({todo:`Appuyez sur le contour doré et faites-en le tour, jusqu’au clac.`,why:`Le dernier geste. Écoutez : la boîte fermée, son battement devient plus sourd.`},`fond`,`glace_fond`)]},{id:`controle`,stage:`timing`,title:`Le contrôle`,todo:`Touchez « Lancer la mesure ».`,why:`Remontée à fond, puis pendue un jour entier, elle dira la vérité. L’appareil l’écoute et compte les secondes gagnées ou perdues.`,gestures:[{kind:`time`,id:`controle`}]}],uw=new Map([[`cadran`,{why:`Ses deux pieds entrent dans la platine, les vis les bloquent par le côté. Il ne doit plus bouger.`}],[`aiguille-heures`,{why:`Tenue par le centre, présentée sur le canon de la roue des heures.`}],[`chasser_aiguille_heures`,{todo:`Chassez-la : appuyez sur son centre sans lâcher, relâchez dans la zone dorée.`,why:`Un demi-millimètre au-dessus du cadran. Trop basse, elle frotte.`}],[`aiguille-minutes`,{why:`Vingt-deux croisements par jour, et jamais un contact.`}],[`chasser_aiguille_minutes`,{todo:`Chassez-la de même, et relâchez dans la zone dorée.`,why:`Entre elle et celle des heures, il doit rester la place d’une feuille de papier.`}],[`aiguille-seconde`,{why:`Pas de stop-seconde sur ce mouvement : inutile de viser le 60.`}],[`chasser_aiguille_seconde`,{why:`Trois dixièmes au-dessus du petit cadran. Trop basse, elle frotte.`}],[`verification-jeux`,{why:`Couronne tirée d’un cran. De midi à minuit, elles ne doivent ni se toucher, ni toucher le cadran.`}],[`sortir-tige`,{why:`À l’atelier, on la tire d’un cran, puis on desserre la vis de tirette, de deux tours au plus.`}],[`emboiter`,{why:`Cadran en haut, il descend droit, sans toucher les bords.`}],[`remettre-tige`,{why:`Son carré cherche celui du pignon coulant. À l’atelier, on resserre ensuite la vis de tirette.`}],[`poussieres`,{why:`En lumière rasante, le grain ressort. Oublié, il peut finir dans les roues.`}],[`lunette`,{why:`Dernier coup de soufflet, sur le cadran et sous la glace : on ferme.`}],[`fixage`,{why:`Le mouvement ne doit plus avoir de jeu dans la boîte.`}]]),dw=e=>e.kind===`tighten`||e.kind===`oil`||e.kind===`press`,fw=`cadran`;function pw(e){return e===`whole`?lw:lw.slice(lw.findIndex(e=>e.id===fw))}function mw(e,t,n,r){let{todo:i,why:a}=n?.words??t,o={todo:i,why:a,...e===`casing`&&uw.get(n?.words===void 0?t.id:n.id)},s=r||n===void 0?void 0:vC(n);return s===void 0?o:{...o,todo:s}}var hw=new Map(lw.flatMap(e=>e.gestures).map(e=>[e.id,e]));function gw(e){let t=hw.get(e);if(t===void 0)throw Error(`Unknown gesture "${e}"`);return t}function _w(e){let t=cw.find(t=>t.id===e);if(t===void 0)throw Error(`Unknown stage "${e}"`);return t}function vw(e){switch(e.kind){case`place`:case`push`:return e.parts;case`tighten`:return[e.part];default:return[]}}function yw(e,t){let n=0x811c9dc5^e;for(let r of`${t}/${e}`)n=Math.imul(n^(r.codePointAt(0)??0),16777619);return n=Math.imul(n^n>>>15,0x85ebca6b),(((n=Math.imul(n^n>>>13,0xc2b2ae35))^n>>>16)>>>0)/4294967296}function bw(e,t,n,r){return n+(r-n)*yw(e,t)}var xw={enough:.88,tooMuch:1.12,limit:1.32,worst:30,duration:1.2},Sw={enough:.9,pinches:1.2,tooMuch:1.8,limit:2.3,worst:45,duration:3.4},Cw={enough:.91,tooMuch:1.09,limit:1.32,worst:36,duration:1.7},ww={thick:{enough:.87,tooMuch:1.13,limit:1.6,worst:24,duration:1.7},thin:{enough:.86,tooMuch:1.14,limit:1.6,worst:24,duration:1.05}};function Tw(e){switch(e.kind){case`tighten`:return e.beats?Sw:xw;case`oil`:return ww[e.grade];case`press`:return Cw}}function Ew(e,t){let{enough:n,tooMuch:r}=Tw(e);return t<n?`short`:t>r?`over`:`right`}function eT(e,t){let{pinches:n=1/0}=Tw(e),r=Ew(e,t);return r===`right`&&t>n?`pinched`:r}var tT=.55,nT=.44999999999999996,rT=e=>e*(tT+nT*e),iT=e=>(Math.sqrt(tT**2+4*nT*e)-tT)/(2*nT),aT={byArc:.45,byEye:.75};function oT(e,t,n){let r=e.findIndex((e,r)=>r>0&&t<=e[n]),[i,a]=e.slice(r<0?-2:r-1);if(i===void 0||a===void 0)throw Error(`A table needs two lines`);let o=+(n===0);return i[o]+(t-i[n])/(a[n]-i[n])*(a[o]-i[o])}function sT(e,{serial:t,isByEye:n},r,i){let{duration:a,enough:o,tooMuch:s,pinches:c=s,limit:l}=Tw(e),u=a*bw(t,e.id,.85,1.15),[d,f]=[iT(o),iT(c)],p=Math.max(u*(f-d),n?aT.byEye:aT.byArc),m=[[0,0],[u*d,d],[u*d+p,f],[u*(d+1)+p,f+1]];return Math.min(l,rT(oT(m,oT(m,iT(r),1)+i,0)))}var cT=.5,lT=e=>-7*((280/e)**3-1),uT=18,dT=60,fT=.75,pT={aiguille_heures:[`Aiguille des heures`,`elle frotte sur le cadran`],aiguille_minutes:[`Aiguille des minutes`,`elle frotte sur celle des heures`],aiguille_seconde:[`Petite seconde`,`elle frotte sur le petit cadran`]},mT={one:`Une vis forcée, hors des ponts`,many:e=>`${e} vis forcées, hors des ponts`,effect:`à changer, mais la marche n’y perd rien`,swing:0};function hT(e,t){switch(e.kind){case`tighten`:{let{bridge:n}=e;return n===void 0?mT:{one:`Vis du ${n} forcée`,many:e=>`${e} vis du ${n} forcées`,effect:`le pont ne tient plus à plat, ${n===`pont de rouage`?`les axes frottent`:`l’axe frotte`}`,swing:t}}case`oil`:return{one:`Trop d’huile sur la ${e.pivot}`,many:e=>`Trop d’huile sur ${e} roues`,effect:`la goutte s’étale, et l’axe finit à sec`,swing:t};case`press`:{let[n=`Aiguille`,r=`elle frotte`]=pT[e.part]??[];return{one:`${n} trop basse`,many:()=>`${n} trop basse`,effect:r,swing:t}}}}var gT={one:`Balancier descendu trop vite`,many:()=>`Balancier descendu trop vite`,effect:`son pivot est marqué : il frotte dans son rubis`},_T={one:`Un grain de poussière oublié`,many:e=>`${e} grains de poussière oubliés`,effect:`la poussière épaissit l’huile et freine les roues`,swing:12};function vT(e){let t=gw(e.gesture),{measure:n=1,missed:r=0}=e;if(t.kind===`dust`)return Array.from({length:r},()=>_T);if(dw(t)){let e=function(e,t){let{tooMuch:n,limit:r,worst:i}=Tw(e);return t<=n?0:12+(i-12)*Math.min(1,(t-n)/(r-n))}(t,n);return e===0?[]:[hT(t,e)]}let i=t.kind===`lower`?function(e){return e>=fT?0:12+(dT-12)*Math.min(1,(fT-e)/fT)}(n):0;return i===0?[]:[{...gT,swing:i}]}var yT=`son pivot est marqué : il frotte dans son rubis`,bT=`elle est faussée : elle frotte au passage`,xT=`un éclat de métal est tombé dans les roues`,ST={roue_echappement:yT,roue_moyenne:yT,roue_centre:yT,roue_seconde:yT,ancre:yT,balancier:yT,cadran:`un de ses pieds est faussé : il appuie sur la roue des heures`,aiguille_heures:bT,aiguille_minutes:bT,aiguille_seconde:bT,lunette:`des poussières sont retombées sur le cadran`};function CT(e){let t=gw(e.gesture),n=t.kind===`place`?t.label:`Pièce`;return{one:`${n} : une chute`,many:e=>`${n} : ${e} chutes`,effect:ST[e.gesture]??xT,swing:uT}}var wT=e=>e.reduce((e,t)=>e+t.swing,0);function TT(e){return 150+130*Math.exp(-e/130)}function ET(e,t){let n=TT(wT(e));return{rate:t+lT(n),swing:n}}function eE(e,t){let n=wT(e),r=new Map;for(let t of e)r.set(t.one,[...r.get(t.one)??[],t]);return[...r.values()].flatMap(r=>{let[i]=r;if(i===void 0)return[];let a=wT(r);return{fault:r.length===1?i.one:i.many(r.length),effect:i.effect,seconds:a===0?0:lT(TT(n))*a/n,without:ET(e.filter(({one:e})=>e!==i.one),t),gesture:i.gesture}})}var tE=.5,nE=e=>Math.abs(e)<=tE;function rE(e){let t=[...e.deeds.flatMap(e=>vT(e).map(t=>({...t,gesture:e.gesture}))),...e.drops.map(e=>({...CT(e),gesture:e.gesture}))],n=e.deeds.find(e=>e.rate!==void 0)?.rate;return{...ET(t,n??0),offbeat:Math.abs(e.deeds.find(e=>e.offbeat!==void 0)?.offbeat??0),regulation:n===void 0?void 0:function(e,t,n){let{rate:r}=ET(e,t),i=nE(r)||nE(t)&&!n,a=r>0?`trop d’avance`:`pas assez d’avance`,o=nE(t)?`un rien : la ligne est à plat`:`l’avance qu’il lui fallait`;return{fault:n?`Votre retouche`:`Votre réglage`,effect:i?o:n?a:`la ligne n’était pas à plat`,seconds:t,without:ET(e,0),gesture:`reglage`,isRight:i}}(t,n,e.left!==void 0),causes:eE(t,n??0).toSorted((e,t)=>e.seconds-t.seconds)}}var iE=({swing:e})=>Math.round(e)>=240,aE=[{words:`Main d’or`,slowest:-.9,fastest:.9,swing:270},{words:`Dans la tolérance d’un chronomètre`,slowest:-4,fastest:6,swing:240,note:`Un chronomètre est une montre dont la marche a été contrôlée par un bureau officiel.`},{words:`Une bonne montre de tous les jours`,slowest:-5,fastest:15,swing:240},{words:`À l’heure, mais le souffle court`,slowest:-4,fastest:15,swing:180},{words:`Presque une bonne montre`,slowest:-10,fastest:20,swing:180},{words:`Elle marche, à retoucher`,slowest:-20,fastest:40,swing:180}];function oE({rate:e,swing:t}){let n=Math.round(e*10)/10,r=aE.findIndex(({slowest:e,fastest:r,swing:i})=>n>=e&&n<=r&&Math.round(t)>=i);return r<0?aE.length:r}var sE=e=>aE[oE(e)]?.words??`À reprendre`,cE=e=>aE[oE(e)]?.note,lE=({rate:e})=>Math.round(Math.abs(e)*10),uE=e=>oE(e)===0,dE=(e,t)=>oE(e)<oE(t),fE=1.5,pE=e=>Math.abs(e)<=fE;function mE(e,t,n,r){return(yw(e,`${t}/way`)<.5?-1:1)*bw(e,`${t}/slant`,n,r)}var hE=(e,t)=>mE(e,t,14,32),gE=90,_E=3,vE=e=>mE(e,`tige_remontoir`,14,40),yE=e=>Math.round(e/gE)*gE,bE=e=>Math.abs(e-yE(e))<=_E;function xE(e,t){return{serial:e,course:t,deeds:[],drops:[],spent:0,pace:[]}}function SE(e,t){let n=pw(t).flatMap(e=>e.gestures.map(({id:e})=>({gesture:e})));return{...xE(e,t),deeds:n}}var CE=({deeds:e})=>e.every(({isByEye:e=!1})=>e);function wE(e,t){return e.deeds.some(e=>e.gesture===t)}var TE=(e,t)=>t.gestures.every(t=>wE(e,t.id)),EE=({aside:e},t)=>e!==void 0&&t.gestures.some(({id:t})=>e.deeds.some(e=>e.gesture===t));function eD(e){return pw(e.course).filter(t=>!TE(e,t)&&!EE(e,t))}function tD(e){let t=eD(e),n=e=>!t.some(t=>t.id===e);return t.filter((e,t)=>e.after===void 0?t===0:e.after.every(n))}function nD(e){return tD(e)[0]}function rD(e){return tD(e).flatMap(t=>t.gestures.find(t=>!wE(e,t.id))??[])}function iD(e){let t=pw(e.course).flatMap(e=>e.gestures).filter(t=>wE(e,t.id));return[...function(e){let t=pw(e)[0];return lw.slice(0,t===void 0?0:lw.indexOf(t)).flatMap(e=>e.gestures)}(e.course),...t]}var aD=60;function oD(e,t){if(e.spent===void 0)return e;let n=e.spent+Math.min(t,aD),{pace:r=[]}=e,i=pw(e.course).length-eD(e).length>r.length;return{...e,spent:n,...e.pace!==void 0&&i&&{pace:[...r,n]}}}function sD(e,t){let n=rD(e).find(e=>e.id===t.gesture);return n===void 0||dw(n)&&Ew(n,t.measure??0)===`short`||n.kind===`aim`&&!pE(t.aim??0)?e:{...e,deeds:[...e.deeds,t]}}function cD(e,t){return rD(e).some(e=>e.id===t)?{...e,drops:[...e.drops,{gesture:t}]}:e}function lD(e){return nD(e)===void 0}function uD(e){let t=pw(e.course).flatMap(e=>e.gestures),n=new Set([...e.deeds,...e.aside?.deeds??[]].map(e=>e.gesture));return t.filter(({id:e})=>n.has(e)).length/t.length}var dD={minimumFractionDigits:1,maximumFractionDigits:1},fD=new Intl.NumberFormat(`fr-FR`,{...dD,signDisplay:`exceptZero`}),pD={style:`unit`,unit:`second`,unitDisplay:`long`},mD=new Intl.NumberFormat(`fr-FR`,{...dD,...pD}),hD=new Intl.NumberFormat(`fr-FR`,{maximumFractionDigits:1,...pD});function gD(e){return`${fD.format(e)} s`}var _D=e=>mD.format(Math.abs(e)),vD=e=>`environ ${hD.format(Math.abs(e))}`;function yD(e){let t=Math.round(e),n=`${t%60} s`;return t<60?n:`${Math.floor(t/60)} min ${n}`}function bD(e){return Math.abs(e)<.05?`garde l’heure`:`${e<0?`retarde`:`avance`} de ${_D(e)} par jour`}var xD=e=>`${e.charAt(0).toLocaleUpperCase(`fr`)}${e.slice(1)}`,SD=e=>`${xD(e)}.`,CD=new Intl.DateTimeFormat(`fr-FR`,{day:`numeric`,month:`long`,year:`numeric`,timeZone:`UTC`}),wD=e=>CD.format(new Date(`${e}T12:00:00Z`)),TD=e=>e.replaceAll(`-`,`-⁠`).replaceAll(/ (?=[:;?!»])/gu,`\xA0`).replaceAll(`« `,`«\xA0`),ED=(e,t)=>n=>n===1?e:t(n),eO=new Map([[`place`,ED(`Une pièce posée du premier coup`,e=>`${e} pièces posées du premier coup`)],[`tighten`,ED(`Une vis serrée juste`,e=>`${e} vis serrées juste`)],[`oil`,ED(`Une goutte d’huile, dosée juste`,e=>`${e} gouttes d’huile, dosées juste`)],[`lower`,()=>`Le balancier, posé comme une plume`],[`press`,ED(`Une aiguille à la bonne hauteur`,e=>`${e} aiguilles à la bonne hauteur`)],[`dust`,()=>`Pas un grain sous la glace`]]);function tO({isRight:e,seconds:t,fault:n,effect:r}){return e?nE(t)?`La ligne, bien à plat`:`Le réglage, juste pour une montre pendue`:`${n} : ${r}`}function nO(e){let{regulation:t}=rE(e),n=new Set(e.drops.map(e=>e.gesture)),r=e.deeds.filter(e=>vT(e).length===0&&!n.has(e.gesture)),i=[...eO].flatMap(([e,t])=>{let n=r.filter(t=>gw(t.gesture).kind===e);return n.length===0?[]:`${t(n.length)}${e===`tighten`?function(e){let t=e.filter(({tries:e})=>e===1).length;return t===0?``:t<e.length?`, dont ${t} d’un seul geste`:t===1?`, d’un seul geste`:`, chacune d’un seul geste`}(n):``}`});return t?.isRight===!0?[...i,tO(t)]:i}var rO=(e,t)=>rE(sD(e,t)).swing,iO=(e,t)=>e.hasComeBack?``:` La montre y perd ${vD(rE(t).rate-rE(e).rate)} par jour.`;function aO(e,t){let[n]=vT(t);if(n===void 0)return;let r=`${n.one}. ${SD(n.effect)}`;return n.swing===0?r:`${r}${gw(t.gesture).kind===`press`&&e.aside===void 0?` Vous pourrez la reposer avant d’emboîter la montre.`:iO(e,sD(e,t))}`}var oO=(e,t)=>`Une chute. ${SD(CT({gesture:t}).effect)}${iO(e,cD(e,t))}`,sO=({seconds:e})=>Math.abs(e)<.05;function cO({regulation:e,causes:t}){return[...e!==void 0&&!(e.isRight&&sO(e))?[e]:[],...t].toSorted((e,t)=>Math.abs(t.seconds)-Math.abs(e.seconds))}function lO(e){let{regulation:t}=e,n=cO(e).find(e=>!sO(e)&&!(e===t&&t.isRight));if(n===void 0)return;let r=n===t?`${n.fault}, ${n.effect}`:n.fault.replace(` : `,`, `);return`${r.charAt(0).toLocaleLowerCase(`fr`)}${r.slice(1)}`}function uO(e){let t;for(let n of cO(e))dE(n.without,t?.without??e)&&(t=n);return t}var dO=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,fO=24,pO=62,mO=.021,hO=7,gO=`#1a2a6b`,_O=`#b5482a`,vO=230,yO=.055;function bO(e,t,{offbeat:n,swing:r}){let i=e?1:-1,a=Math.sin(t*5.1+i)+Math.sin(t*8.7+2.4*i);return i*n*hO/2+Math.max(0,vO-r)*yO*a}function xO(e,t,n,r){let i=((n+r/2)%r+r)%r;e.beginPath(),e.arc(t,i,1.7,0,7),e.fill()}function SO(e,t,n,r){for(let i=0;i*pO<t*fO;i++){let[t,a]=[i/fO,i%2==1];e.fillStyle=a?_O:gO,xO(e,t*pO,bO(a,t,r)-r.rate*mO*t*pO,n)}}var CO=class{#e;#t=[];#n=0;#r=0;#i=0;#a=!1;constructor(e){this.#e=e}print(e,t){let n=this.#e.element(`paper`);if(!(n instanceof HTMLCanvasElement))return;let{clientWidth:r,clientHeight:i}=n,a=n.getContext(`2d`);if(a===null||r===0)return;let o=Math.min(2,devicePixelRatio);n.width!==Math.round(r*o)&&([n.width,n.height]=[Math.round(r*o),Math.round(i*o)]);let s=pO*e;this.#i+=e;for(let e of this.#t)e.x-=s;this.#n-=t.rate*mO*s,this.#r-=e,this.#r<=0&&(this.#r+=1/fO,this.#a=!this.#a,this.#t.push({x:r-10,y:this.#n+bO(this.#a,this.#i,t),ink:this.#a?_O:gO})),this.#t=this.#t.filter(e=>e.x>-4),a.setTransform(o,0,0,o,0,0),a.clearRect(0,0,r,i);for(let{x:e,y:t,ink:n}of this.#t)a.fillStyle=n,xO(a,e,t,i)}},wO={attitude:[-34,0,0],target:[0,0,1],span:46},TO={...wO,span:38},EO={attitude:[-32,0,0],target:[0,5,0],span:64},ek={attitude:[0,0,0],target:[0,5.6,0],span:60},tk={lying:{attitude:[-46,0,16],target:[0,3.6,0],span:49},upright:{attitude:[-48,0,18],target:[0,3,0],span:60}},nk={lying:{attitude:[-44,0,10],target:[0,-2,22],span:52},upright:{attitude:[-44,0,10],target:[0,-5,22],span:58}},rk=36577,ik={attitude:[-10,-16,0],target:[-11,3,0],span:52},ak={lying:{attitude:[-58,0,-30],target:[8.6,-9.3,5],span:8.4},upright:{attitude:[-58,0,-30],target:[9.2,-10.3,3.1],span:11}},ok={lying:{attitude:[-42,0,0],target:[0,-.5,4],span:41},upright:{attitude:[-42,0,0],target:[0,1.5,4],span:52}},sk={lying:{attitude:[-34,0,0],target:[1.5,-5,1],span:22},upright:{attitude:[-34,0,0],target:[1.5,-5,1],span:27}},ck={lying:{attitude:[-30,0,0],target:[0,4,2],span:52},upright:{attitude:[-30,0,0],target:[0,20,2],span:52}},lk={lying:{attitude:[-80,0,-42],target:[3.4,5.4,.9],span:12.5},upright:{attitude:[-80,0,-42],target:[2.9,4.3,-1.7],span:12.5}},uk={attitude:[-28,0,0],target:[0,18,0],span:48},dk=(e,t)=>({attitude:[-22,0,0],target:e,span:3+17*t}),fk=([e,t,n],r)=>[e*r,t*r,n];function pk([e,t,n],r){if(r===void 0)return TO;let i=H.clamp((r-5)/15,0,1),a=1-i;return{attitude:[-34,0,0],target:[e*a,t*a,H.lerp(n,1,i)],span:H.lerp(24,46,i)}}var mk={place:(e,{receives:t},n)=>t?EO:pk(e,n),tighten:([e,t,n],{part:r,beats:i=!1})=>r.startsWith(`vis_cadran`)?{attitude:[-62,0,35-90*Math.sign(e)],target:[e,t,n],span:13}:{attitude:[-36,0,0],target:i?[e-4.2,t-3.4,n]:[e,t,n],span:18},oil:e=>({attitude:[-26,0,0],target:e,span:6.5}),seat:e=>dk(e,.17),fit:e=>({attitude:[-26,0,0],target:e,span:8.5}),aim:([e,t,n])=>({attitude:[-14,0,0],target:[e,t/2,n],span:24}),press:([e,t,n],{part:r})=>({attitude:[-74,0,-75],target:[e,t+.5,n+.7],span:r===`aiguille_seconde`?9:15}),close:()=>ok,lower:e=>({attitude:[-46,0,0],target:fk(e,.8),span:27}),spin:()=>({attitude:[-34,0,0],target:[0,-2,1],span:40}),rock:e=>({lying:{attitude:[-34,0,0],target:e,span:9.5},upright:{attitude:[-34,0,0],target:e,span:12}}),wind:([e,t,n])=>({attitude:[-30,0,0],target:[e,t-7,n],span:30}),letRun:([e,t,n])=>({lying:{attitude:[-30,0,0],target:[e,t-15,n],span:42},upright:{attitude:[-30,0,0],target:[e,t-8,n],span:45}}),beat:e=>({attitude:[-34,0,0],target:fk(e,.85),span:24}),regulate:e=>({attitude:[-34,0,0],target:fk(e,.85),span:24}),turnOver:()=>({attitude:[-22,0,0],target:[0,4,0],span:62}),check:()=>ck,pull:()=>uk,push:()=>uk,dust:()=>({attitude:[-20,0,0],target:[0,0,1],span:44}),time:()=>ek};function hk(e,t,n){return(0,mk[e.kind])(t,e,n)}var gk=86400,[_k,vk,yk,bk]=[1.4,1.2,1.1,1.6],xk=10,[Sk,Ck]=[1,3.6],wk=1.6,Tk=.6,[Ek,eA]=[13,2],tA=2.6;function nA(e,{regulation:t,causes:n}){let r=n.toReversed().map(({fault:e,seconds:t})=>({words:e,isSlip:!0,bends:t})),i=t&&{words:tO(t),isSlip:!t.isRight,bends:0};return e.before===void 0?[...nO(e).map(e=>({words:e,isSlip:!1,bends:0})),...i?.isSlip===!0?[i]:[],...r]:[...r,...i?[i]:[]]}var rA=class{#e;#t;#n;#r;#i;#a;#o;#s;#c;#l=0;#u=-1;#d=`hours`;#f=0;constructor(e,t,n){this.#e=e,this.#o=t,this.#s=Sk+Ck+(n?wk:0),this.#c=t?0:e.movement.time,this.#t=rE(e.run),this.#n=nA(e.run,this.#t),this.#r=new CO(e.overlay),this.#i=Math.min(yk,xk/Math.max(1,this.#n.length)),this.#a=_k+vk+this.#i*this.#n.length+bk,dO()&&(this.#l=this.#a+this.#s),e.beating.loudness=eA,e.stage.look(ek,_k),this.tick(0)}confirm(){this.#l=Math.max(this.#l,this.#a)}tick(e){if(this.#l+=e,this.#d===`over`)return;this.#o&&this.#e.tilt(N(Math.min(1,this.#l/_k))-1);let t=this.#l-this.#a;t<0?this.#p(e):this.#d===`hours`&&this.#h(`hush`),t>=Sk&&this.#d===`hush`&&this.#h(`figure`),t>=this.#s&&this.#h(`over`)}leave(){this.#e.movement.rate=0,this.#e.beating.loudness=1}#p(e){let{movement:t,overlay:n,sound:r}=this.#e,{regulation:i,rate:a,offbeat:o,swing:s}=this.#t,c=Math.max(0,this.#l-_k)/(this.#a-_k),l=gk*N(c);t.setTime(this.#c+l+a*l/gk),n.element(`hour`)?.replaceChildren(`${Math.floor(l/3600)} h`),this.#f-=e*Ek*Math.sin(c*Math.PI),this.#f<0&&(this.#f+=1,r.tooth());let u=this.#l-_k-vk,d=this.#n.reduce((e,{bends:t},n)=>e+t*N(H.clamp((u-n*this.#i)/Tk,0,1)),i?.seconds??0),f=H.lerp(280,s,N(H.clamp(c*1.4,0,1)));this.#r.print(e,{rate:d,offbeat:o,swing:f}),this.#m(H.clamp(Math.floor(u/this.#i)+1,0,this.#n.length))}#m(e){if(e===this.#u)return;let t=this.#u<0?void 0:this.#n[e-1];this.#u=e,t?.isSlip?this.#e.sound.refuse():t&&this.#e.sound.latch(),this.#g()}#h(e){let{movement:t,beating:n,sound:r,stage:i}=this.#e;this.#d=e,e===`hush`&&(n.loudness=0),e===`figure`&&r.gong(),e===`over`&&(n.loudness=1,t.setTime(rk),t.rate=this.#t.rate,i.look(tk,tA)),this.#g()}#g(){this.#e.show({day:{told:this.#n.slice(0,this.#u),phase:this.#d}})}},iA=`echo`,aA=1.1,oA=60,sA=class{#e;#t;#n;constructor(e,t){this.#e=e,this.#t=t}say(e,t,n=aA){this.#n=t.clone();let r=this.#e.element(iA);r?.replaceChildren(e),r?.animate([{opacity:0},{opacity:1,offset:.12},{opacity:1,offset:.5},{opacity:0}],n*1e3)}tick(){if(this.#n===void 0)return;let{x:e,y:t}=this.#t.spotOf(this.#n);this.#e.put(iA,{x:H.clamp(e,oA,this.#t.width-oA),y:t})}},cA=256,lA=cA/2;function uA(e,t){let n=document.createElement(`canvas`);[n.width,n.height]=[cA,cA];let r=n.getContext(`2d`);if(r===null)throw Error(`No 2D canvas`);let i=r.createRadialGradient(lA,lA,0,lA,lA,lA);for(let[t,n]of e)i.addColorStop(t,n);r.fillStyle=i,r.fillRect(0,0,cA,cA),t?.(r);let a=new Ef(n);return a.colorSpace=Tr,a}var dA=[`auto`,`light`,`high`,`full`],fA={auto:`Auto`,light:`Légère`,high:`Haute`,full:`Maximale`},pA={sound:!0,todo:!0,why:!1,names:!1,marks:!0,quality:`auto`},mA={sound:`rouanet/son`,todo:`rouanet/consignes`,why:`rouanet/explications`,names:`rouanet/noms`,marks:`rouanet/guides`,quality:`rouanet/qualite`};function hA(e){let t=t=>e?.getItem(mA[t])??void 0,n=e=>{let n=t(e);return n===void 0?pA[e]:n===`oui`};return{sound:n(`sound`),todo:n(`todo`),why:n(`why`),names:n(`names`),marks:n(`marks`),quality:dA.find(e=>e===t(`quality`))??pA.quality}}function gA(e,t,n){let r=n===!0?`oui`:`non`;e?.setItem(mA[t],typeof n==`string`?n:r)}var _A=500,vA=34,yA=.84,bA=e=>`rgb(6 8 8 / ${e})`,xA=e=>`rgb(34 21 8 / ${e})`,SA=class{root;isOn=!1;constructor(){let e=new vh(_A,_A),t=e.getAttribute(`uv`);for(let e=0;e<t.count;e++)t.setXY(e,(t.getX(e)-.5)*_A/vA+.5,(t.getY(e)-.5)*_A/vA+.5);let n=new su({map:uA([[0,xA(.5)],[.3,xA(.54)],[.55,xA(.7)],[.8,bA(.9)],[1,bA(1)]]),transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1});this.root=new Y(e,n),this.root.renderOrder=20}tick(e){let{material:t}=this.root;t.opacity=H.damp(t.opacity,this.isOn?yA:0,5,e),this.root.visible=t.opacity>.01}},CA=({x:e,y:t},n,r=0)=>({x:e+n,y:t+r}),wA=class{camera=new i1;table=new wo;#e=new r0;#t=1;#n=1;aim(e,t,n,r,i=0){[this.#t,this.#n]=[n,r],T6(this.camera,this.table,e,t,n,r),this.table.translateZ(-i),this.camera.updateMatrixWorld(),this.table.updateMatrixWorld()}spotOf(e){let{x:t,y:n}=this.table.localToWorld(e.clone()).project(this.camera);return{x:(t+1)/2*this.#t,y:(1-n)/2*this.#n}}pointAt({x:e,y:t},n){this.#e.setFromCamera(new U(e/this.#t*2-1,1-t/this.#n*2),this.camera);let r=this.table.worldToLocal(this.#e.ray.origin.clone()),i=this.table.worldToLocal(this.#e.ray.origin.clone().add(this.#e.ray.direction));return r.lerp(i,(n-r.z)/(i.z-r.z))}scaleAt(e){let t=this.camera.position.z-this.table.localToWorld(e.clone()).z;return this.#n/(2*t*Math.tan(H.degToRad(this.camera.fov/2)))}},TA=2;function EA(e){return e===`light`?1.25:e===`full`?Math.max(TA,devicePixelRatio):TA}var ej=`#0c0f0e`;function tj(e){let t=[];return e.traverseVisible(e=>{if(!(e instanceof Y))return;let n=e.material;n instanceof fl&&t.push(n.opacity)}),t}var nj=class{darkness=new SA;#e=new wA;#t=new as;#n;#r;#i=`auto`;#a={width:1,height:1};#o={x:0,y:0,width:1,height:1};#s=this.#o;#c;#l;#u={elapsed:1,lasts:1};#d=0;#f=0;#p=0;#m=0;#h=0;constructor(e,t,n){this.#n=new C6({canvas:e,antialias:!0,powerPreference:`high-performance`}),this.#n.debug.onShaderError=(e,t,r,i)=>{n([e.getProgramInfoLog(t),e.getShaderInfoLog(r),e.getShaderInfoLog(i)].join(` `))},this.#t.background=new J(ej),this.#r=new _C(this.#n,this.#t),this.#c=t,this.#l=t,this.table.add(this.darkness.root),this.#t.add(this.table)}get table(){return this.#e.table}get width(){return this.#a.width}get room(){return Math.min(this.#o.width,this.#o.height)}async prepare(){await this.#r.prepare(this.#e.camera)}async finish(){await this.#r.finish()}layOut(e,t,n){(e!==this.#a.width||t!==this.#a.height)&&(this.#s=n),this.#a={width:e,height:t},this.#o=n,this.#n.setPixelRatio(EA(this.#i)),this.#n.setSize(e,t,!1),this.refresh(),this.#v()}get quality(){return this.#i}set quality(e){this.#i=e,this.#r.quality=e===`auto`?void 0:fA[e],this.layOut(this.#a.width,this.#a.height,this.#o)}refresh(){this.#h++}due(e,t){return this.#r.due(e,t||this.#g<1)}look(e,t=.9,n=0){this.#c=this.view,this.#l=e,this.#s=this.#_,this.#u={elapsed:0,lasts:dO()?0:t},[this.#f,this.#p]=[this.#d,n],this.#g===1&&this.#v()}get view(){let{width:e,height:t}=this.#a,n=`span`in this.#l?this.#l:this.#l[e>t?`lying`:`upright`];return this.#g===1?n:E6(this.#c,n,this.#g)}get lamp(){return this.#d}set lamp(e){this.#d=e,this.#r.azimuth=e}tick(e){this.darkness.tick(e),(this.#g!==1||this.#m!==0)&&(this.#u.elapsed+=e,this.#m=this.#m<.004?0:H.damp(this.#m,0,15,e),this.#v())}render(){let{camera:e}=this.#e;this.#r.still(e,[this.#h,...tj(this.table)])?this.#r.rest(e):this.#r.render(e)}photograph(e,t,n){let r=document.createElement(`canvas`);return[r.width,r.height]=[t,n],this.#n.setPixelRatio(1),this.#n.setSize(t,n,!1),this.#e.aim(e,{x:0,y:0,width:t,height:n},t,n),this.#r.render(this.#e.camera),r.getContext(`2d`)?.drawImage(this.#n.domElement,0,0,t,n),this.layOut(this.#a.width,this.#a.height,this.#o),this.render(),r}spotOf(e){return this.#e.spotOf(e)}pointAt(e,t){return this.#e.pointAt(e,t)}scaleAt(e){return this.#e.scaleAt(e)}towardLight(e,t){return this.#r.catchLight(this.table.localToWorld(e.clone()),t,this.#e.camera).transformDirection(this.table.matrixWorld.clone().invert())}sink(e){this.#m=e}dispose(){this.#r.dispose(),this.#n.dispose()}get#g(){let{elapsed:e,lasts:t}=this.#u;return e<t?N(e/t):1}get#_(){let e=e=>H.lerp(this.#s[e],this.#o[e],this.#g);return{x:e(`x`),y:e(`y`),width:e(`width`),height:e(`height`)}}#v(){this.lamp=H.lerp(this.#f,this.#p,this.#g);let{width:e,height:t}=this.#a;this.#e.aim(this.view,this.#_,e,t,this.#m)}},rj=-3.5,ij=220,aj={shelf:17.75,wall:18.55,outside:22,shelfHeight:0,wallHeight:.8},oj={y:31.79,z:-1.85},sj=.55,cj=120;function lj(...[e,t,n]){let r=uA([[0,e],[.32,t],[.62,n],[1,ej]]);return new Y(new vh(ij,ij),new su({map:r,toneMapped:!1,transparent:!0}))}function uj(){let e=new Y(new vh(ij,ij),new Sh({opacity:.42}));return e.receiveShadow=!0,e}function dj(e,t,n){let[r,i]=[H.degToRad(105),H.degToRad(435)],a=new nm;a.absarc(0,0,aj.outside,r,i,!1),a.absarc(0,0,e,i,r,!0);let o=.18;return new ph(a,{depth:n-t-2*o,bevelSize:o,bevelThickness:o,bevelOffset:-.18,bevelSegments:3,curveSegments:96}).translate(0,0,t+o)}function fj(){let{y:e,z:t}=oj,n=e-sj;return new xh(new hp([[e+90,t-2.3],[e+5,t-2.3],[e+1.6,t-2.1],[n+.25,t-1.1],[n,t],[n+.45,t+1.2],[e+1.4,t+1.9],[e+2.6,t+2.1]].map(([e,t])=>new W(0,e,t))),90,sj,16)}var pj=class{root=new wo;#e=new wo;#t;#n=[lj(`#2b3530`,`#212925`,`#141a18`),lj(`#232a3a`,`#181d29`,`#0f131b`)];support=`ring`;constructor(){let e=new og({color:`#1d2523`,metalness:.9,roughness:.5});this.#t=new Y(fj(),new og({color:`#c9ccca`,metalness:1,roughness:.22})),this.#t.castShadow=!0,this.#t.position.y=cj;for(let t of[dj(aj.shelf,rj,aj.shelfHeight),dj(aj.wall,aj.shelfHeight,aj.wallHeight)]){let n=new Y(t,e);n.castShadow=!0,n.receiveShadow=!0,this.#e.add(n)}for(let[e,t]of[...this.#n,uj()].entries())t.position.z=rj+e*.01,t.renderOrder=e-3,this.root.add(t);this.root.add(this.#e,this.#t)}set reach(e){this.#t.position.z=e}settle(){this.tick(60)}tick(e){let{position:t}=this.#e,{position:n}=this.#t;t.x=H.damp(t.x,this.support===`ring`?0:-140,4,e),n.y=H.damp(n.y,this.support===`hook`?0:cj,5,e);let[,{material:r}]=this.#n;r.opacity=H.damp(r.opacity,+(this.support===`hook`),3,e),this.#e.visible=t.x>-120,this.#t.visible=n.y<119}},mj=`guide`,hj=5,[gj,_j,vj,yj]=[.35,1.15,.35,1.1],bj=class{#e;#t=0;constructor(e){this.#e=e}rest(e=!1){this.#t=e?3.4:0}tick(e,t){let n=this.#e.element(mj),[r,i=r]=t;this.#t+=e;let a=this.#t<hj||r===void 0?void 0:(this.#t-hj)%(gj+_j+vj+yj);if(n===void 0)return;if(a===void 0||r===void 0||i===void 0){n.style.opacity=`0`;return}let o=dO()?0:N((a-gj)/_j),s=H.smoothstep(a,0,gj)*(1-H.smoothstep(a,gj+_j,gj+_j+vj));n.style.opacity=s.toFixed(3),n.style.scale=(1.35-.35*H.smoothstep(a,0,gj)).toFixed(3),this.#e.put(mj,{x:H.lerp(r.x,i.x,o),y:H.lerp(r.y,i.y,o)})}},xj=new ea,Sj=class{parts;box=new bs;center=new W;#e=new W;#t;constructor(e,t){this.#t=e,this.parts=t;let n=new W;for(let r of t){let{positions:t}=e.shapeOf(r),[i,a,o]=u(r).position;for(let e=0;e<t.length;e+=3)this.box.expandByPoint(n.set((t[e]??0)+i,(t[e+1]??0)+a,(t[e+2]??0)+o))}this.box.getCenter(this.center);let[r]=t;if(r===void 0||u(r).group!==`aiguilles`)return;let[i,a]=u(r).position;this.#e.set(this.center.x-i,this.center.y-a,0),this.center.set(i,a,this.center.z)}get toMiddle(){return this.#e.clone()}get size(){let{x:e,y:t}=this.box.getSize(new W);return Math.max(e,t)}get footprint(){return this.parts.map(e=>{let{positions:t,indices:n}=this.#t.shapeOf(e),[r,i]=u(e).position,a=new Float32Array(t.length/3*2);for(let e=0;e<t.length/3;e++)a[2*e]=(t[3*e]??0)+r,a[2*e+1]=(t[3*e+1]??0)+i;return{points:a,indices:n}})}hold({at:e,lean:t=xj,scale:n=1,without:r}){for(let i of this.parts){this.#t.place(i,{offset:P.offset,turn:r===void 0?0:-O(i,r)});let{position:a,quaternion:o,scale:s}=this.#t.objectOf(i);a.sub(this.center).multiplyScalar(n).applyQuaternion(t).add(e),o.premultiply(t),s.setScalar(n)}}rest(e){for(let t of this.parts)this.#t.objectOf(t).scale.setScalar(1),this.#t.place(t,e(t))}},Cj=220,wj=.32,Tj=.004,Ej=.5,eM=.4,tM=({values:e,width:t},n,r)=>e[r*t+n]??0;function nM(e){let[t,n,r,i]=[1/0,1/0,-1/0,-1/0];for(let{points:a}of e)for(let e=0;e<a.length;e+=2){let[o=0,s=0]=[a[e],a[e+1]];t=Math.min(t,o),r=Math.max(r,o),n=Math.min(n,s),i=Math.max(i,s)}let a=Math.max(r-t,i-n)/Cj,o=Math.ceil(4*wj/a)+2,s=e=>Math.ceil(e/a)+2*o,[c,l]=[s(r-t),s(i-n)];return{values:new Float32Array(c*l),width:c,height:l,cell:a,origin:[t-o*a,n-o*a]}}function rM(e,{points:t,indices:n}){let{cell:r,origin:i,width:a,height:o,values:s}=e,c=e=>((t[2*e]??0)-i[0])/r-.5,l=e=>((t[2*e+1]??0)-i[1])/r-.5;for(let e=0;e<n.length;e+=3){let[t=0,r=0,i=0]=[n[e],n[e+1],n[e+2]],[u,d,f,p,m,h]=[c(t),l(t),c(r),l(r),c(i),l(i)],g=(f-u)*(h-d)-(m-u)*(p-d);if(Math.abs(g)<1e-9)continue;let _=Math.sign(g),[v,y]=[Math.max(0,Math.ceil(Math.min(u,f,m))),Math.min(a-1,Math.floor(Math.max(u,f,m)))],[b,x]=[Math.max(0,Math.ceil(Math.min(d,p,h))),Math.min(o-1,Math.floor(Math.max(d,p,h)))];for(let e=b;e<=x;e++)for(let t=v;t<=y;t++)_*((f-u)*(e-d)-(t-u)*(p-d))>=0&&_*((m-f)*(e-p)-(t-f)*(h-p))>=0&&_*((u-m)*(e-h)-(t-m)*(d-h))>=0&&(s[e*a+t]=1)}}function iM(e,t,{lines:n,across:r,length:i,along:a},o){for(let s=0;s<n;s++){let n=0;for(let c=-o;c<i+o;c++)c+o<i&&(n+=e[s*r+(c+o)*a]??0),c-o-1>=0&&(n-=e[s*r+(c-o-1)*a]??0),c>=0&&c<i&&(t[s*r+c*a]=n/(2*o+1))}}function aM({values:e,width:t,height:n},r){let i=new Float32Array(e.length);for(let a=0;a<3;a++)iM(e,i,{lines:n,across:t,length:t,along:1},r),iM(i,e,{lines:t,across:1,length:n,along:t},r)}function oM(e){let{values:t,cell:n}=e;aM(e,Math.max(1,Math.round(wj/n/3)));for(let[e,n]of t.entries())t[e]=+(n>Tj);aM(e,2)}var sM=[[],[0,3],[1,0],[1,3],[2,1],[0,3,2,1],[2,0],[2,3],[3,2],[0,2],[1,0,3,2],[1,2],[3,1],[0,1],[3,0],[]];function cM(e){let{width:t,height:n,cell:r,origin:i}=e,a=new Map,o=(e,n,r)=>r===0?2*(n*t+e):r===2?2*((n+1)*t+e):2*(n*t+e+ +(r===1))+1,s=(t,n,a)=>{let[o,s]=[t+ +(a===1),n+ +(a===2)],[c,l]=a%2==0?[o+1,s]:[o,s+1],[u,d]=[tM(e,o,s),tM(e,c,l)],f=(Ej-u)/(d-u);return[i[0]+(o+.5+(c-o)*f)*r,i[1]+(s+.5+(l-s)*f)*r]};for(let r=0;r<n-1;r++)for(let n=0;n<t-1;n++){let t=sM[[tM(e,n,r),tM(e,n+1,r),tM(e,n+1,r+1),tM(e,n,r+1)].reduce((e,t,n)=>e+(t>=Ej?1<<n:0),0)]??[];for(let e=0;e<t.length;e+=2){let[i=0,c=0]=[t[e],t[e+1]];a.set(o(n,r,i),{to:o(n,r,c),point:s(n,r,i)})}}let c=[];for(let e of a.keys()){let t=[];for(let n=e,r=a.get(n);r!==void 0;n=r.to,r=a.get(n))t.push(r.point),a.delete(n);t.length>2&&c.push(t)}return c}var lM=e=>e.reduce((e,t)=>e+t,0)/e.length;function uM(e,t){let[n,r]=[lM(e.map(([e])=>e)),lM(e.map(([,e])=>e))],i=e.map(([e,t])=>Math.hypot(e-n,t-r));if(Math.max(...i)-Math.min(...i)>t)return e;let a=lM(i);return e.map((t,i)=>{let o=2*Math.PI*i/e.length;return[n+a*Math.cos(o),r+a*Math.sin(o)]})}function dM(e){let t=nM(e);for(let n of e)rM(t,n);return oM(t),cM(t).filter(e=>function(e){return e.reduce((t,[n,r],i)=>{let[a,o]=e[(i+1)%e.length]??[n,r];return t+(n*o-a*r)/2},0)}(e)>eM).map(e=>uM(e,t.cell))}var fM=new J(`#e9c27a`),pM=new J(`#b27f1c`),mM=(e,t)=>e.flatMap((n,r)=>{let[i,a]=[2*r,2*((r+1)%e.length)];return t(n)?[i,i+1,a,a,i+1,a+1]:[]});function hM(e,t){let n=e.length,r=new Float32Array(n*6);for(let[i,[a,o]]of e.entries()){let[s,c]=e[(i+n-2)%n]??[a,o],[l,u]=e[(i+2)%n]??[a,o],d=Math.max(1e-6,Math.hypot(l-s,u-c)),[f,p]=[(u-c)/d*(t/2),(s-l)/d*(t/2)];r.set([a+f,o+p,0,a-f,o-p,0],i*6)}let i=new nl;return i.setAttribute(`position`,new fc(r,3)),i.setIndex(mM(e,()=>!0)),i}var gM=class{root=new wo;#e=new su({transparent:!0,opacity:0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:2});#t;#n;#r=0;#i=0;hold=0;wanted=1;#a=0;constructor(e){let t=e.parts.some(e=>u(e).group===`aiguilles`);this.#e.color=t?pM:fM;let n=.16+e.size*.006;this.#t=dM(e.footprint),this.#n=this.#t.map(e=>new Y(hM(e,n),this.#e));for(let e of this.#n)e.renderOrder=10;this.root.add(...this.#n),this.root.position.z=e.center.z}keep(e){for(let[t,{geometry:n}]of this.#n.entries())n.dispose(),n.setIndex(mM(this.#t[t]??[],([t,n])=>e({x:t,y:n})))}flash(){this.#a=1}tick(e,t){this.#i+=e,this.#a*=Math.exp(-11*e),this.#r+=((t?this.wanted:0)-this.#r)*(1-Math.exp(-9*e));let n=.72+.2*Math.sin(this.#i*3.2);this.#e.opacity=Math.max(this.#a,this.#r*(n+(1-n)*this.hold)),this.root.visible=this.#e.opacity>.01}dispose(){this.root.removeFromParent();for(let{geometry:e}of this.#n)e.dispose();this.#e.dispose()}},_M={beat:{range:6,step:.05,pace:[.008,.06]},regulate:{range:150,step:.2,pace:[.12,1.4]}};function vM(e){let t=t=>yw(e,`${t}/way`)<.5?-1:1;return{rate:t(`rate`)*Math.round(bw(e,`rate`,450,1200))/10,offbeat:t(`offbeat`)*Math.round(bw(e,`offbeat`,18,42))/10}}var yM=.35,bM=(e,t)=>Math.abs(e-t)<=yM?t:e;function xM(e){return e.deeds.flatMap(e=>{let t=gw(e.gesture);return t.kind===`press`?vT(e).map(({one:e,effect:n})=>({hand:t.part,words:`${e} : ${n}.`})):[]})}var SM=(e,t)=>e.kind===`aim`||e.kind===`press`?t.has(e.part):e.kind===`place`&&e.parts.some(e=>t.has(e));function CM(e){let t=new Set(xM(e).map(({hand:e})=>e));t.has(`aiguille_heures`)&&t.add(`aiguille_minutes`);let n=new Set(lw.flatMap(({gestures:e})=>e.filter(e=>SM(e,t)).map(({id:e})=>e)));return{...e,deeds:e.deeds.filter(e=>!n.has(e.gesture))}}var wM=.85,TM=[`tige_remontoir`,`couronne`],EM=.9,eN={aiguille_heures:{by:.54,parts:[`aiguille_heures`]},aiguille_minutes:{by:.15,parts:[`aiguille_minutes`,`chaussee`]},aiguille_seconde:{by:.3,parts:[`aiguille_seconde`]}};function tN(e){let{by:t,parts:n}=eN[e]??{by:0,parts:[]};return new Map(n.map(e=>[e,[0,0,-t]]))}var nN={offset:P.offset,turn:et.poseOf(`beliere`,46)?.turn??0};function rN(e,t){return t===0?P:et.poseOf(e,u(e).step-t/function(e){let[t=P.offset]=d(u(e).step).path??[];return Math.hypot(...t)}(e))??P}var iN={beat:127/280,regulate:-18},aN={beat:[`porte_piton`,`piton`],regulate:[`raquette`]};function oN(e,t){let n={offset:P.offset,turn:t/iN[e]};return new Map(aN[e].map(e=>[e,n]))}function sN({serial:e,deeds:t}){let n=vM(e);return t.flatMap(({rate:e,offbeat:t})=>[...e===void 0?[]:oN(`regulate`,e-n.rate),...t===void 0?[]:oN(`beat`,t-n.offbeat)])}function cN(e){let t=new Map;for(let n of iD(e))if(n.kind===`fit`&&t.delete(n.part),n.kind===`aim`&&t.set(n.part,e.deeds.find(e=>e.gesture===n.id)?.aim??0),n.kind===`place`&&n.askew)for(let r of n.parts)t.set(r,hE(e.serial,r));return t}function lN(e){switch(e.kind){case`tighten`:case`fit`:case`press`:return[e.part];case`lower`:case`seat`:case`close`:return e.parts;case`push`:return[...e.parts,`beliere`];default:return[]}}function uN(e,t){for(let n of lN(t))e.set(n,P);switch(t.kind){case`place`:for(let n of t.parts)e.set(n,rN(n,t.proud??0));t.receives&&e.set(`beliere`,nN);break;case`check`:for(let t of TM)e.set(t,{offset:[0,EM,0],turn:0});break;case`pull`:for(let n of t.parts)e.delete(n)}}function dN(e){let t=nD(e)?.gestures.filter(t=>!wE(e,t.id))??[];return t[0]?.kind===`tighten`?t.flatMap(e=>e.kind===`tighten`?e.part:[]):[]}function fN(e){let t=new Map(sw.map(e=>[e,P]));for(let n of iD(e))uN(t,n);for(let[n,r]of cN(e))t.set(n,{offset:(t.get(n)??P).offset,turn:r});for(let[n,r]of xM(e).flatMap(({hand:e})=>[...tN(e)]))t.set(n,{offset:r,turn:t.get(n)?.turn??0});for(let[n,r]of sN(e))t.set(n,r);for(let n of dN(e))t.set(n,rN(n,wM));let[n]=rD(e);return n?.kind===`place`&&n.receives&&uN(t,n),t}function pN(e){return iD(e).filter(({kind:e})=>e===`turnOver`||e===`time`).length%2==0?`bridges`:`dial`}var mN=e=>iD(e).reduce((e,t)=>e+(`teeth`in t?t.teeth*6:0),0);function hN(e){return wE(e,`fermer_lunette`)&&wE(e,`fermer_fond`)?`hook`:wE(e,`sortir_tige`)?`mat`:`ring`}var gN=.5,_N=1,vN=60,yN=7,bN=.5,xN=class{#e;#t;point;#n;#r;#i;#a;#o;#s=!1;#c;constructor(e,t){this.#e=e,this.#t=t;let n=new Sj(e.watch,[t.part]);this.#r=n.box.max.y-u(t.part).position[1],this.#a=hE(e.run.serial,t.part),this.#o=this.#a,this.point=this.#u(0),this.#n=new gM(n),this.#n.root.position.z+=t.from,e.watch.root.add(this.#n.root),e.show({targets:[{id:t.id,label:`Tourner l’aiguille`}]})}down({x:e}){this.#i=e}move({x:e}){if(this.#i===void 0)return;let t=(e-this.#i)/this.#e.stage.scaleAt(this.point);this.#l(H.radToDeg(t/this.#r*gN)),this.#i=e}up(){this.#i!==void 0&&(this.#i=void 0,this.confirm())}cancel(){this.#i=void 0}key(e,t){return e!==`ArrowLeft`&&e!==`ArrowRight`&&e!==`Enter`?!1:(t&&(e===`Enter`?this.confirm():this.#l(e===`ArrowLeft`?-1:_N)),!0)}guide(){if(this.#i!==void 0||this.#c!==void 0)return[];let[e,t]=[this.#a,0].map(e=>this.#e.stage.spotOf(this.#u(e)));return e===void 0||t===void 0?[]:[e,CA(e,(t.x-e.x)/gN)]}confirm(){if(this.#c!==void 0)return;let{sound:e}=this.#e;pE(this.#a)?(e.turn(0),e.latch(),this.#n.flash(),this.#c=0):Math.abs(this.#a)<yN&&this.#e.say(`Presque : encore un peu à ${this.#a<0?`droite`:`gauche`}.`)}tick(e){let{watch:t,overlay:n,stage:r,sound:i}=this.#e,a=this.#o;this.#o=H.damp(a,this.#a,22,e),i.turn(Math.min(.2,Math.abs(this.#o-a)/20)),t.place(this.#t.part,{offset:rN(this.#t.part,this.#t.from).offset,turn:this.#o}),this.#n.tick(e,this.#e.marks),n.put(this.#t.id,r.spotOf(this.#u(this.#o))),this.#c!==void 0&&(this.#c+=e,this.#c>bN&&this.#e.made({gesture:this.#t.id,aim:Math.round(this.#a*100)/100}))}leave(){this.#e.sound.turn(0),this.#n.dispose()}#l(e){if(this.#c!==void 0)return;let t=Math.round(this.#a/5);this.#a=H.clamp(this.#a+e,-60,vN);let n=pE(this.#a);this.#n.hold=+!!n,n&&!this.#s?(this.#e.marks&&this.#e.sound.ready(),this.#e.whisper(`Elle vise le milieu du XII : lâchez.`)):!n&&(this.#s||Math.round(this.#a/5)!==t)&&this.#e.whisper(`${Math.round(Math.abs(this.#a))} degrés à ${this.#a<0?`gauche`:`droite`} du XII.`),this.#s=n}#u(e){let{position:t}=u(this.#t.part),n=H.degToRad(e),r=new W(t[0]+this.#r*Math.sin(n),t[1]+this.#r*Math.cos(n),t[2]+this.#t.from);return this.#e.toTable(r)}},SN=75,[CN,wN]=[.12,.55],TN=class{#e;#t;#n=0;constructor(e,t){this.#e=e;let n=fN(e.run);this.#t=t.map(e=>[e,n.get(e)??P]),this.tick(0)}get isOver(){return this.#n>CN+wN}tick(e){this.#n+=e;let t=1-N(Math.min(1,Math.max(0,this.#n-CN)/wN));for(let[e,{offset:n,turn:r}]of this.#t){let[i,a,o]=n,s=[i+SN*t,a,o];this.#e.watch.place(e,{offset:s,turn:r})}}},EN=1.1,eP=2.4,tP=34,nP=1.7,rP=3,iP=2,aP=.6,oP=.9,sP=.15,cP=e=>H.mapLinear(H.clamp(e,4,30),4,30,32,17),lP=(e,{box:t})=>new bs().setFromPoints([t.min,t.max].map(t=>e.toTable(t.clone()))),uP=class{seat;lie;#e;#t;#n;#r;#i;#a;#o=new W;#s=!1;constructor(e,t){let{askew:n,parts:r}=t.gesture,[i]=r,a=n===!0&&i!==void 0?hE(e.run.serial,i):0;this.#e=e.stage,this.#t=t,this.seat=e.toTable(t.bundle.center.clone()),this.lie=new ea().setFromAxisAngle(new W(0,0,-1),H.degToRad(a)),this.#r=lP(e,t.bundle),this.#i=[...fN(e.run).keys()].filter(e=>!t.bundle.parts.includes(e)).map(t=>lP(e,new Sj(e.watch,[t]))),this.#n=this.seat.clone().setZ(this.#d(this.seat)+EN),this.#a=t.at.clone()}get isCaught(){return this.#s}get isInPlace(){return this.#s||this.#p(this.#e.spotOf(this.#t.at))<1}get ground(){return this.#d(this.#t.at)}get away(){return Math.hypot(this.#a.x,this.#a.y)}aim(e){this.#s=this.#p(e)<(this.#s?nP:1),this.#a.copy(this.#s?this.#n:this.#f(e))}press(e,t){let n=aP*this.#c;this.aim(CA(this.#e.spotOf(this.#a),e*n,-t*n))}wait(e){this.aim(e?CA(this.#e.spotOf(this.seat),0,rP*this.#c):this.#e.spotOf(new W(0,-18.3,0)))}under(e){return this.#e.spotOf(this.#p(e)<iP?this.seat:this.#a)}follow(e){let{at:t,lean:n,bundle:r}=this.#t,i=this.#u,a=this.#o,o=cP(r.size),s=Math.ceil(e*120);for(let n=0;n<s;n++){let n=e/s;a.addScaledVector(i.clone().sub(t),o*o*n).multiplyScalar(1/(1+2*o*n)),t.addScaledVector(a,n),this.#l||(t.z=Math.max(t.z,this.ground))}this.#t.scale=H.damp(this.#t.scale,1,14,e);let c=Math.min(.16,EN/r.size),l=new W(-a.y,a.x,0).multiplyScalar(.0016).clampLength(0,c),u=new ea().setFromAxisAngle(l.clone().normalize(),l.length()).multiply(this.lie);n.slerp(u,1-Math.exp(-12*e))}get#c(){return Math.max(eP*this.#e.scaleAt(this.seat),tP)}get#l(){let{x:e,y:t}=this.#t.at;return Math.hypot(e-this.seat.x,t-this.seat.y)<sP}get#u(){let{at:e,gesture:t}=this.#t,{seat:n}=this;return this.#l?this.#s?n.clone().setZ(Math.min(this.#n.z,n.z+(t.proud??0)+oP)):e.z<H.lerp(n.z,this.#n.z,.8)?this.#n:this.#a:this.#a}#d({x:e,y:t}){let n=this.#r.clone().translate(new W(e-this.seat.x,t-this.seat.y));n.expandByVector(new W(0,0,1/0));let r=this.#i.filter(e=>e.intersectsBox(n)).map(({max:e})=>e.z);return Math.max(0,...r)+this.seat.z-this.#r.min.z}#f(e){let t=0;for(;;){let n=this.#e.pointAt(e,t),r=this.#d(n)+EN;if(r<=t)return n;t=r}}#p({x:e,y:t}){let n=new W(e,t),[r,i]=[this.#e.spotOf(this.seat),this.#e.spotOf(this.#n)];return new p0(new W(r.x,r.y),new W(i.x,i.y)).closestPointToPoint(n,!0,new W).distanceTo(n)/this.#c}},dP={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,1],ArrowDown:[0,-1]},fP=.6;function*pP({positions:e,indices:t}){let n=(t=0)=>new W().fromArray(e,3*t);for(let e=0;e<t.length;e+=3)yield new ys(n(t[e]),n(t[e+1]),n(t[e+2]))}function mP(e,t){let n=new W(...u(t).axis),r=e=>e.getMidpoint(new W).dot(n),i=[...pP(e.shapeOf(t))].filter(e=>e.getNormal(new W).dot(n)>.99),a=Math.min(...i.map(r)),o=i.filter(e=>r(e)<a+.02).map(e=>({face:e,area:e.getArea()})),s=o.reduce((e,t)=>e+t.area,0),c=new W;for(let e of o)c.addScaledVector(e.face.getMidpoint(new W),e.area/s);let l=new W(n.z,0,+(n.z===0)),d=n.clone().cross(l),[f,p,m]=[0,0,0];for(let{face:e,area:t}of o){let[n,r,i]=[e.a.sub(c),e.b.sub(c),e.c.sub(c)];for(let e of[n,r,i,n.clone().add(r).add(i)]){let[n,r]=[e.dot(l),e.dot(d)];f+=t*n*n/12,p+=t*n*r/12,m+=t*r*r/12}}let h=Math.atan2(2*p,f-m)/2,g=(f+m)/2+Math.hypot((f-m)/2,p);return{middle:c,along:l.multiplyScalar(Math.cos(h)).addScaledVector(d,Math.sin(h)).multiplyScalar(Math.sqrt(12*g/s))}}function hP(e,t,n,r){let i=new W(r.x,r.y,0).normalize(),[a,o,s]=u(t).position,c=new W(a,o,s).sub(n),l=[];for(let{a:n,b:r,c:a}of pP(e.shapeOf(t))){let e=[n,r,a].map(e=>{let{x:t,y:n,z:r}=e.add(c);return{reach:t*i.x+n*i.y,aside:n*i.x-t*i.y,z:r}}),[t,o]=e.flatMap((t,n)=>{let r=e[(n+1)%3];if(r===void 0||t.aside<0==r.aside<0)return[];let i=t.aside/(t.aside-r.aside);return new W(t.reach+i*(r.reach-t.reach),0,t.z+i*(r.z-t.z))}).toSorted((e,t)=>e.x-t.x);t&&o&&l.push([t,o])}let d=Math.max(...l.map(([,e])=>e.x));for(let e=d-fP;e<=d;e+=.1){let t=l.filter(([t,n])=>t.x<=e&&n.x>=e).flatMap(([t,n])=>t.x===n.x?[t.z,n.z]:H.mapLinear(e,t.x,n.x,t.z,n.z));if(t.length>1){let[r,a]=[Math.min(...t),Math.max(...t)];return{point:i.multiplyScalar(e).setZ((r+a)/2).add(n),thickness:a-r}}}throw Error(`Nothing to hold on "${t}" toward (${r.x.toFixed(2)}, ${r.y.toFixed(2)})`)}var gP=30,_P=1.6,vP=new W(.52,-.76,.38).normalize(),yP=H.degToRad(60),bP=new W(0,0,1).cross(vP).normalize().applyAxisAngle(vP,yP),xP=class{#e;#t;#n=new W;#r=0;#i;constructor(e,{parts:t,center:n,size:r}){let i=t.includes(`coq`),a=i?`coq`:t[0];if(this.#e=e,this.#t=a??``,this.#i=r<gP,a===void 0||!this.#i)return;let o=i?new W(...u(`vis_coq`).position):n,{point:s,thickness:c}=hP(e.watch,a,o,e.wayToWatch(vP.clone()));this.#n.copy(e.wayToTable(s.sub(n))),this.#r=c}follow({at:e,lean:t,scale:n}){if(!this.#i)return;let{toolbox:r}=this.#e;r.tweezers.gap=this.#r*n;let i=this.#n.clone().multiplyScalar(n).applyQuaternion(t).add(e);r.hold(`tweezers`,this.#t,{tip:i,toward:vP,across:bP})}open(){this.#i&&(this.#e.toolbox.tweezers.gap=this.#r+_P)}},SP=`seat`,CP={seconds:.3,pixels:10},wP=.16,TP=class{#e;#t;#n=new Map;#r;#i;#a;#o;constructor(e){this.#e=e,this.#t=rD(e.run).filter(e=>e.kind===`place`);let[t]=this.#t;t?.receives===!0?this.#r=new TN(e,t.parts):this.#c(),e.show({targets:[{id:SP,label:e.marks?`Le contour doré`:`Sa place`}]})}guide(e){let{overlay:t,stage:n,marks:r}=this.#e,[i]=this.#t,a=r&&this.#i===void 0&&i!==void 0?t.middleOf(`slot:${i.id}`):void 0;if(a===void 0)return[];let o=n.spotOf(this.point);return[a,e?{x:o.x,y:o.y+66}:o]}get point(){return this.#e.toTable(this.#s?.center.clone()??new W)}get size(){let{size:e=0}=this.#s??{};return this.#e.marks||e>36.6?e:void 0}get#s(){let[e]=this.#t;return(this.#i?.part??(e&&this.#e.tray.find(e.id)))?.bundle}down(e,t){if(this.#i!==void 0&&this.#i.phase!==`held`)return;let n=t?.startsWith(`slot:`)?t.slice(5):void 0;if(n!==void 0&&n!==this.#i?.part.gesture.id&&this.#d(n),this.#i!==void 0){if(this.#a=e,this.#o=void 0,n===void 0){let{x:t,y:n}=this.#i.flight.under(e);this.#o={x:t-e.x,y:n-e.y}}this.move(e)}}move(e){let t=this.#i;if(t?.phase!==`held`||this.#a===void 0)return;let n=e.finger&&this.#o===void 0?66*Math.min(1,(e.time-this.#a.time)/.15):0,{x:r,y:i}=this.#o??{x:0,y:-n};t.flight.aim({x:e.x+r,y:e.y+i}),this.#p(t)}up(e){let t=this.#i,n=this.#a;this.#a=void 0,t?.phase===`held`&&n!==void 0&&(e.time-n.time<CP.seconds&&Math.hypot(e.x-n.x,e.y-n.y)<CP.pixels&&!t.flight.isCaught?t.flight.wait(this.#e.marks):this.#m(t))}cancel(){this.#a!==void 0&&this.#i?.phase===`held`&&this.#h(),this.#a=void 0}key(e,t){let n=this.#i;if(!t||n?.phase!==`held`)return!1;let r=dP[e];if(r!==void 0)return n.flight.press(...r),this.#p(n),!0;if(e===`Enter`||e===` `)this.#m(n);else if(e===`Escape`)this.#h();else return!1;return!0}tick(e){for(let t of this.#n.values())t.tick(e,this.#e.marks);this.#r!==void 0&&this.#l(this.#r,e),this.#e.overlay.put(SP,this.#e.stage.spotOf(this.point));let t=this.#i;t!==void 0&&(t.time+=e,t.phase===`held`?t.flight.follow(e):t.phase===`seating`?this.#g(t):this.#_(t),t.part.draw(this.#e),t.phase===`falling`||t.landed?t.pinch.open():t.pinch.follow(t.part))}leave(){this.#i!==void 0&&(this.#i.part.held=!1);for(let e of this.#n.values())e.dispose()}#c(){let[e]=this.#t;e!==void 0&&(this.#u(e.id).wanted=1)}#l(e,t){e.tick(t),e.isOver&&(this.#r=void 0,this.#i===void 0&&this.#c())}#u(e){let t=this.#n.get(e),n=this.#e.tray.find(e);if(t===void 0){if(n===void 0)throw Error(`No part for "${e}" on the tray`);t=new gM(n.bundle),t.wanted=0,this.#e.watch.root.add(t.root),this.#n.set(e,t)}return t}#d(e){let{tray:t,run:n,sound:r}=this.#e,i=t.find(e);if(i===void 0)return;if(!this.#t.some(t=>t.id===e)){this.#e.say(i.step.notYet??`Pas encore. D’abord : ${(nD(n)?.title??``).toLocaleLowerCase(`fr`)}.`),r.refuse();return}this.#h();for(let e of this.#n.values())e.wanted=0;let a=this.#u(e);a.wanted=1,i.held=!0,this.#i={part:i,pinch:new xP(this.#e,i.bundle),contour:a,flight:new uP(this.#e,i),phase:`held`,landed:!1,time:0,from:0},r.pick(),this.#e.whisper(``),this.#f()}#f(){let e=this.#i?.part.gesture??this.#t[0];e!==void 0&&this.#e.stage.look(hk(e,this.point.toArray(),this.size))}#p({flight:e,contour:t}){e.isCaught&&t.hold===0&&(this.#e.sound.latch(),this.#e.whisper(`Au-dessus de sa place : lâchez.`)),t.hold=+!!e.isCaught}#m(e){let{isInPlace:t,away:n,seat:r}=e.flight;!t&&n>18.3?this.#h():(e.phase=t?`seating`:`falling`,e.time=0,e.from=e.part.at.z-r.z,e.phase===`falling`&&(this.#e.sound.drop(),this.#e.dropped(e.part.gesture.id)))}#h(){this.#i!==void 0&&(this.#i.part.held=!1,this.#i.contour.hold=0,this.#i.contour.wanted=0,this.#i=void 0,this.#c(),this.#f())}#g(e){let{part:t,from:n,time:r,contour:i}=e,{seat:a,lie:o}=e.flight,s=t.gesture.proud??0,{size:c}=t.bundle,l=.16+.006*c+.05*Math.min(5,n-s),u=Math.min(1,r/l),d=H.smoothstep(u,0,.25);t.at.x=H.lerp(t.at.x,a.x,d),t.at.y=H.lerp(t.at.y,a.y,d),t.at.z=a.z+H.lerp(n,s,le(H.clamp((u-.12)/.88,0,1))),t.lean.slerp(o,d),t.scale=H.lerp(t.scale,1,d),i.wanted=1-u,u===1&&!e.landed&&(e.landed=!0,i.flash(),this.#e.sound.seat(c),this.#e.stage.sink(.1+.016*c)),r>l+wP&&this.#e.made({gesture:t.gesture.id})}#_(e){let{part:t,flight:n,from:r,time:i}=e,a=Math.min(1,(i/.09)**2);t.at.z=H.lerp(n.seat.z+r,n.ground,a),i>.09&&t.lean.setFromAxisAngle(new W(1,0,0),.03*Math.exp(-9*i)*Math.sin(60*i)),i>.55&&this.#h()}},EP=48,eF=1,tF={pieces:4,holdOut:.26,reach:3},nF=16.5,rF={press:.03,insist:.05},iF=.45,aF=.75,oF=100,sF=class{#e;#t;#n;#r;#i=new Set(Array.from({length:EP},(e,t)=>t));#a;#o;#s;#c;#l=.75*EP;#u=!1;#d;#f=0;#p;#m=new W;#h;constructor(e,t){this.#e=e,this.#t=t,this.#n=new Sj(e.watch,t.parts),this.#a=this.#n.size/2;let[n]=t.parts;this.#o=u(n).position[2],this.#s=new W(...rN(n,1).offset),this.#c=this.#s.z>0?-1:1,this.#d=this.#c,this.#p=new W(0,0,t.from),this.#r=new gM(this.#n),e.watch.root.add(this.#r.root),e.show({targets:[{id:t.id,label:`Le bord`}]})}down(e){let t=this.#w(e);Math.hypot(t.x,t.y)<nF?(this.#e.say(`Sur le métal, jamais sur la glace.`),this.#e.sound.refuse()):(this.#l=uF(t),this.#u=!0,this.#y(this.#l))}move(e){let t=this.#w(e);this.#u&&Math.hypot(t.x,t.y)>nF&&this.#v(uF(t))}up(){this.#u=!1}key(e,t){return e!==`ArrowLeft`&&e!==`ArrowRight`?!1:(this.#u=t,t&&this.#v(this.#l+(e===`ArrowRight`?this.#c:-this.#c)),!0)}guide(){return this.#u||this.#h!==void 0?[]:[0,EP/7].map(e=>this.#E(this.#g+e*this.#d))}tick(e){let{overlay:t,sound:n}=this.#e;this.#h===void 0?this.#u&&this.#_?this.#b(e):n.turn(0):this.#h+=e,this.#x(e),this.#r.tick(e,this.#e.marks),t.put(this.#t.id,this.#E(this.#g)),(this.#h??0)>aF&&this.#e.made({gesture:this.#t.id})}leave(){this.#e.sound.turn(0),this.#e.lean(new W),this.#r.dispose()}get#g(){for(let e=0;e<EP;e++){let t=cF(this.#l+e*this.#d);if(this.#i.has(t))return t}return this.#l}get#_(){return this.#i.size<=tF.pieces&&[...this.#i].some(e=>Math.abs(lF(this.#l,e))<=tF.reach)}#v(e){let t=lF(this.#l,e);for(let e=1;e<=Math.abs(t)&&!this.#_;e++)this.#d=Math.sign(t),this.#l=cF(this.#l+this.#d),this.#y(this.#l)}#y(e){let t=this.#i.size;for(let t=-1;t<=eF;t++)this.#i.size>tF.pieces&&this.#i.delete(cF(e+t));if(this.#i.size===t)return;this.#e.sound.give(),this.#r.keep(({x:e,y:t})=>this.#i.has(uF({x:e,y:t})));let n=Math.floor(4*this.#i.size/EP);n<Math.floor(4*t/EP)&&this.#e.whisper(`${[`Presque fermé`,`Trois quarts`,`La moitié`,`Un quart`][n]??``}.`)}#b(e){let{sound:t,stage:n}=this.#e;if(this.#f+=e,t.turn(1),this.#f<tF.holdOut)return;this.#f=0;for(let e of this.#i)Math.abs(lF(this.#l,e))<=tF.reach+tF.pieces&&this.#i.delete(e);if(this.#r.keep(({x:e,y:t})=>this.#i.has(uF({x:e,y:t}))),this.#i.size>0)return;this.#h=0,this.#r.keep(()=>!0),this.#r.wanted=0,this.#r.flash(),n.sink(.9),t.turn(0),t.clack();let r=n.spotOf(new W(0,-23,0));this.#e.praise(`Clac !`,n.pointAt(CA(r,0,oF),0),aF)}#x(e){let{center:t}=this.#n,[n,r]=[this.#S,this.#C];for(let t of[`x`,`y`,`z`])this.#p[t]=H.damp(this.#p[t],n[t],this.#h===void 0?20:60,e),this.#m[t]=H.damp(this.#m[t],r[t],11,e);let{x:i,y:a,z:o}=this.#p,s=new W(i,a,0);this.#n.hold({at:t.clone().addScaledVector(this.#s,o),lean:new ea().setFromAxisAngle(s.clone().normalize().cross(this.#s),s.length()/this.#a)}),this.#e.lean(this.#m)}get#S(){let e=this.#i.size/EP;if(e===1)return new W(0,0,this.#t.from);if(e===0)return new W;let t=new W;for(let e of this.#i)t.add(dF(e));let n=t.length()/EP*(Math.PI/Math.sin(Math.PI*e)),r=this.#t.from/2*H.lerp(iF,1,e);return t.setLength(r*Math.min(1,n)).setZ(r)}get#C(){return!this.#u||this.#h!==void 0?new W:this.#e.wayToTable(dF(this.#l)).setZ(0).setLength(this.#_?rF.insist:rF.press)}#w(e){let{stage:t}=this.#e,{z:n}=this.#e.toTable(new W(0,0,this.#o));return this.#e.toWatch(t.pointAt(e,n))}#T(e){return this.#e.toTable(dF(e).multiplyScalar(this.#a).setZ(this.#o))}#E(e){return this.#e.stage.spotOf(this.#T(e))}},cF=e=>H.euclideanModulo(e,EP),lF=(e,t)=>cF(t-e+EP/2)-EP/2,uF=({x:e,y:t})=>Math.floor(cF(Math.atan2(t,e)/(2*Math.PI)*EP)),dF=e=>{let t=(e+.5)/EP*2*Math.PI;return new W(Math.cos(t),Math.sin(t),0)},fF={height:.44,radius:16.5},pF=9,[mF,hF]=[.1,.5],gF=140,_F=3,vF=40,yF=4.6;function bF(e){e.globalCompositeOperation=`lighter`;for(let[t,n]of[[248,7],[7,248]]){let[r,i]=[128-t/2,128-n/2],a=e.createLinearGradient(r,i,t===248?r+t:r,n===248?i+n:i);a.addColorStop(0,`rgb(255 240 215 / 0)`),a.addColorStop(.5,`rgb(255 246 230 / 1)`),a.addColorStop(1,`rgb(255 240 215 / 0)`),e.fillStyle=a,e.fillRect(r,i,t,n)}}var xF=()=>new pl({map:uA([[0,`rgb(255 244 224 / 1)`],[.12,`rgb(255 238 210 / 0.75)`],[.4,`rgb(255 225 180 / 0.12)`],[1,`rgb(255 220 170 / 0)`]],bF),blending:2,depthTest:!1,depthWrite:!1,toneMapped:!1}),SF=class{#e;#t;#n;point;#r=new gh(1,0);#i=xF();#a=new U(-9,-9);#o=this.#a.clone();#s=!1;#c=!1;#l=0;#u;constructor(e,t){this.#e=e,this.#t=t,this.point=e.toTable(new W(0,0,fF.height));let{serial:n}=e.run,r=3+Math.floor(3*yw(n,`dust`));this.#n=Array.from({length:r},(e,t)=>this.#_(n,t,r)),e.stage.darkness.isOn=!0,this.#p()}down(e,t){let n=this.#f(mF).find(n=>{let{x:r,y:i}=this.#h(n);return n.id===t||Math.hypot(r-e.x,i-e.y)<vF});n===void 0?this.move(e):this.#g(n)}move({x:e,y:t,finger:n}){this.#s=!0;let{stage:r}=this.#e,{x:i,y:a}=this.#e.toWatch(r.pointAt({x:e,y:n?t-66:t},this.point.z));this.#d(i,a)}guide(){let e=this.#e.stage.spotOf(this.point);return this.#s?[]:[CA(e,-110,90),CA(e,110,90)]}key(e,t){if(e===`Enter`||e===` `)return t&&this.#g(this.#f(hF)[0]),!0;let n=dP[e];return n!==void 0&&(t&&this.#d(this.#o.x+n[0]*_F,this.#o.y+n[1]*_F),!0)}confirm(){let e=this.#n.filter(e=>e.blown===void 0).length;e===0||this.#c?this.#e.made({gesture:this.#t,missed:e}):(this.#c=!0,this.#u=void 0,this.#p(),this.#e.sound.refuse(),this.#e.say(`Regardez encore, jusqu’aux bords : il en reste.`))}tick(e){let{stage:t,overlay:n}=this.#e;this.#l+=e,this.#a.lerp(this.#o,1-Math.exp(-14*e)),t.lamp=this.#a.x/fF.radius*(gF/2),t.darkness.root.position.copy(this.#e.toTable(new W(this.#a.x,this.#a.y,fF.height)));for(let[t,r]of this.#n.entries()){let{id:i,mesh:a,spark:o,blown:s}=r;n.put(i,this.#h(r));let c=this.#m(r);a.material.opacity=.2+.8*c,o.material.opacity=c,o.scale.setScalar(yF*(.55+.45*c)*(1+.12*Math.sin(7*this.#l+2*t))),s!==void 0&&(r.blown=s+e,a.position.x+=40*e,a.position.z+=16*e,a.visible=s<.35,o.visible=!1)}this.#p()}leave(){this.#e.stage.darkness.isOn=!1,this.#r.dispose(),this.#i.map?.dispose(),this.#i.dispose();for(let{mesh:e,spark:t}of this.#n)e.removeFromParent(),e.material.dispose(),t.removeFromParent(),t.material.dispose()}#d(e,t){this.#o.set(e,t).clampLength(0,fF.radius)}#f(e){return this.#n.filter(t=>t.blown===void 0&&this.#m(t)>e)}#p(){let e=this.#f(hF).map(({id:e})=>e);e.join()!==this.#u&&(e.some(e=>this.#u?.includes(e)===!1)&&(this.#e.sound.glint(),this.#e.whisper(`Un grain brille.`)),this.#u=e.join(),this.#e.show({targets:e.map(e=>({id:e,label:`Souffler le grain de poussière`})),confirm:this.#c?`Laisser ainsi`:`Le cadran est propre`}))}#m({mesh:{position:e}}){let t=Math.hypot(e.x-this.#a.x,e.y-this.#a.y);return 1-H.smoothstep(t,.5*pF,pF)}#h({mesh:e}){return this.#e.stage.spotOf(this.#e.toTable(e.position.clone()))}#g(e){e!==void 0&&e.blown===void 0&&(e.blown=0,this.#c=!1,this.#e.sound.puff())}#_(e,t,n){let r=`grain-${t}`,i=new Y(this.#r,new su({color:new J(9,8.6,7.8),transparent:!0})),a=H.degToRad(360/n*(t+.7*yw(e,`${r}/angle`))),o=fF.radius*Math.sqrt(bw(e,`${r}/radius`,.12,1)),s=bw(e,`${r}/size`,.17,.26);i.position.set(o*Math.cos(a),o*Math.sin(a),fF.height+s*.5),i.scale.set(s,s*bw(e,`${r}/shape`,.5,1),s*.6);let c=new eu(this.#i.clone());return c.position.copy(i.position),c.renderOrder=21,this.#e.watch.root.add(i,c),{id:r,mesh:i,spark:c,blown:void 0}}},[CF,wF]=[[.6,.71],[.75,.86]],TF=new J(`#efe9db`),EF=3,eI=1,tI=2,[nI,rI]=[.09,.55];function iI([e,t],n){let r=new Y(new yh(e,t,4,1,Math.PI/4),new su({color:n,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,side:2}));return r.renderOrder=10,r}var aI=class{#e;#t;point;#n=iI(CF,fM);#r=iI(wF,TF);#i;#a;#o;#s;#c=!1;#l=0;#u=``;constructor(e,t){this.#e=e,this.#t=t,this.#i=hE(e.run.serial,t.part),this.#a=this.#i;let[n,r]=u(t.part).position,i=new W(n,r,new Sj(e.watch,[t.part]).box.max.z-t.from);this.point=e.toTable(i.clone());for(let t of[this.#n,this.#r])t.position.copy(i),e.watch.root.add(t);e.show({targets:[{id:t.id,label:`Tourner la roue`}]}),this.#h()}down(e){this.#o=this.#f(e)}move(e){let[t,n]=[this.#o,this.#f(e)];this.#o=n,t!==void 0&&n!==void 0&&this.#p(H.euclideanModulo(n-t+180,360)-180)}up(){this.#o=void 0}key(e,t){return e!==`ArrowLeft`&&e!==`ArrowRight`?!1:(t&&this.#p(e===`ArrowLeft`?tI:-2),!0)}guide(){return this.#o!==void 0||this.#s!==void 0?[]:[-90,this.#d-90].map(e=>{let t=H.degToRad(e);return this.#e.stage.spotOf(this.point.clone().add(new W(EF*Math.cos(t),EF*Math.sin(t),0)))})}tick(e){let{watch:t,overlay:n,stage:r,sound:i}=this.#e,{id:a,part:o,from:s}=this.#t;this.#l+=e;let c=this.#a;this.#a=H.damp(c,this.#i,26,e),i.turn(Math.min(.25,Math.abs(this.#a-c)/16)),this.#n.material.opacity=.8+.2*Math.sin(this.#l*3.2),this.#r.rotation.z=-H.degToRad(this.#a);for(let e of[this.#n,this.#r])e.visible=this.#s===void 0&&this.#e.marks;n.put(a,r.spotOf(this.point)),this.#s!==void 0&&(this.#s+=e);let l=H.clamp((this.#s??0)/nI,0,1);t.place(o,{offset:rN(o,s*(1-l**2)).offset,turn:this.#a}),l===1&&!this.#c&&this.#m(),(this.#s??0)>rI&&this.#e.made({gesture:a})}leave(){this.#e.sound.turn(0);for(let e of[this.#n,this.#r])e.removeFromParent(),e.geometry.dispose(),e.material.dispose()}get#d(){return yE(this.#i)-this.#i}#f(e){let{x:t,y:n}=this.#e.stage.pointAt(e,this.point.z).sub(this.point);return Math.hypot(t,n)<eI?void 0:H.radToDeg(Math.atan2(n,t))}#p(e){this.#s===void 0&&(this.#i+=e,bE(this.#i)?(this.#i=yE(this.#i),this.#s=0):this.#h())}#m(){this.#c=!0,this.#e.sound.seat(12),this.#e.stage.sink(.25),this.#e.praise(`Juste.`,this.point)}#h(){let e=`Encore ${5*Math.ceil(Math.abs(this.#d)/5)} degrés à ${this.#d<0?`droite`:`gauche`}.`;e!==this.#u&&(this.#u=e,this.#e.whisper(e))}},oI={color:`#e4e6e8`,metalness:1,roughness:.24},sI={color:`#f2f1ee`,metalness:1,roughness:.42},cI={color:`#e9e2d0`,metalness:0,roughness:.5};function lI([e,t,n,r]){let i=.28*Math.min(t,n),[a,o]=[t/2,n/2],s=[new U(a,o-i),new U(a-i,o)],c=[...s,...s.toReversed().map(e=>new U(-e.x,e.y))];return[...c,...c.toReversed().map(e=>new U(e.x,-e.y))].map(t=>new W(t.x,t.y+r,e))}var uI=e=>{let[t,n,r,i]=e;return t&&n&&r&&i?[t,n,r,t,r,i]:[]};function dI(...e){let t=e.map(lI),n=t.flatMap((e,n)=>e.flatMap((r,i)=>{let a=(i+1)%e.length;return uI([r,e[a],t[n+1]?.[a],t[n+1]?.[i]])})),[r=[],i=[]]=[t[0]?.toReversed(),t.at(-1)],a=[r,i].flatMap(e=>e.flatMap((t,n)=>n%2==1?uI([e[0],e[n],e[n+1],e[n+2]]):[])),o=new nl().setFromPoints([...n,...a]);return o.computeVertexNormals(),o}var fI=(...e)=>new _h(e.map(([e,t])=>new U(t,e)),32).rotateX(Math.PI/2),pI=(e,t,n)=>Array.from({length:7},(r,i)=>[H.lerp(t,n,i/6),e]);function mI([e,t],...n){let r=new wo;for(let[i,a]of n){let n=i.getAttribute(`position`),o=Float32Array.from({length:4*n.count},(r,i)=>i%4==3?1-H.smoothstep(n.getZ((i-3)/4),e,t):1);i.setAttribute(`color`,new fc(o,4));let s=new Y(i,new og({...a,vertexColors:!0,transparent:!0}));s.castShadow=!0,r.add(s)}return r}var hI=1.5,gI=()=>mI([7,19],[dI([0,hI,.15,0],[1.1,hI,.26,0],[3.5,1.1,1,0]),sI],[fI([3.1,0],[3.1,.55],[3.5,.68],...pI(.68,7,19)),sI]),_I=()=>mI([7,15],[dI([0,.14,.05,0],[.45,.4,.06,0],[1.1,.16,.12,0]),oI],[fI([.9,0],[.9,.08],[5,.17],[7,.25],[8.5,.33],[10,.42],[12.5,.45],[15,.46]),oI]),vI=()=>mI([9,30],[fI([.4,0],[.4,.45],[0,.6],[0,1],[.1,1.12],[3.4,1.3],[3.5,1.3]),cI],[fI([3.4,1.2],[3.5,1.45],...pI(1.45,9,30)),oI]),yI=108,bI=class extends wo{gap=2;#e;#t=2;constructor(){super(),this.#e=[1,-1].map(e=>{let t=mI([20,62],[dI([0,.3,.1,e*.05],[4,.62,.3,e*.35],[12,1.25,.55,e*1.2],[24,2.5,.8,e*2.3],[40,4.6,.95,e*3.4],[64,7,1,e*3.6]),oI]);t.position.z=-108;let n=new wo().add(t);return n.position.z=yI,n}),this.add(...this.#e)}tick(e){this.#t=H.damp(this.#t,this.gap,26,e);for(let[e,t]of this.#e.entries())t.rotation.x=(e===0?1:-1)*Math.asin(this.#t/2/yI)}},xI=24,SI=80,CI=2,wI=.5332,TI=1.2,EI=150,eL=2.4,tL=new W(.62,-.28,.73),nL=new W(0,0,1),rL=new W(1,0,0),iL={aiguille_heures:1.45,aiguille_seconde:.45},aL={tighten:`screwdriver`,oil:`oiler`,press:`spindle`},oL={tighten:`Serrer la vis`,oil:`Poser l’huile`,press:`Chasser l’aiguille`},sL={tighten:`Pas assez serrée. Appuyez encore, elle reprend où elle en est.`,oil:`La goutte est trop petite. Appuyez encore, elle reprend où elle en est.`,press:`Pas encore à fond. Appuyez encore, elle reprend où elle en est.`},cL={tighten:`La vis tient : lâchez.`,oil:`La goutte arrive au bord : lâchez.`,press:`L’aiguille est à sa place : lâchez.`},lL=.35,[uL,dL]=[3.4,.8],fL=.5,pL=1.55;function mL(e,t){let{box:n,center:r}=new Sj(e.watch,[t]),[i,a]=[new W(r.x,r.y,n.min.z),new W(r.x,r.y,n.max.z)];return e.toTable(i.clone()).z>e.toTable(a.clone()).z?i:a}function hL(e,t){let{middle:n,along:r}=mP(e.watch,t),i=e.wayToTable(new W(...u(t).axis)),{position:a,quaternion:o}=e.watch.objectOf(t);return()=>({tip:e.toTable(n.clone().applyQuaternion(o).add(a)),toward:i,across:e.wayToTable(r.clone().applyQuaternion(o)),bore:r.length()/hI})}var gL=class{#e;#t;point;#n;#r;#i;#a=eL;#o=0;#s=0;#c=0;#l;#u=0;#d;#f;#p=!1;constructor(e,t){this.#e=e,this.#t=t;let n=t.kind===`tighten`?hL(e,t.part):void 0;this.point=n?.().tip??e.toTable(mL(e,t.part)),t.kind===`oil`&&(this.#n=this.#v(t.part)),this.#r=wI*new Sj(e.watch,[t.part]).size/2,this.#i=n??(()=>({tip:this.point.clone().addScaledVector(nL,this.#o),toward:t.kind===`oil`?tL:nL,across:rL,bore:iL[t.part]??1}));let{enough:r,tooMuch:i,pinches:a=i,limit:o}=Tw(t),s=t.kind===`tighten`&&t.leftHanded===!0;e.show({targets:[{id:t.id,label:oL[t.kind]}],gauge:{from:r/o,to:a/o,limit:o,leftHanded:s}}),this.#_(0)}down({x:e,y:t,time:n},r){this.#d!==void 0&&this.#d.seen>fL&&(this.#d.seen=this.#d.lasts);let i=this.#e.stage.spotOf(this.point);!(!this.#e.marks||r===this.#t.id||Math.hypot(e-i.x,t-i.y)<SI)||this.#p||(this.#l=n,this.#c++,this.#e.whisper(``))}up({time:e}){if(this.#l===void 0||this.#p)return;let t=this.#f===`right`?Tw(this.#t).enough:0;this.#s=Math.max(t,this.#g(e-CI*this.#u)),this.#l=void 0;let{sound:n}=this.#e;n.turn(0);let r=Ew(this.#t,this.#s);if(this.#_(this.#s),r===`short`){this.#e.say(sL[this.#t.kind]);return}this.#p=!0,this.#t.kind===`oil`?n.oil():n.tighten(r===`over`);let i={gesture:this.#t.id,measure:this.#s,tries:this.#c},a=aO(this.#e.run,i),o=this.#t.kind===`press`;a===void 0?this.#e.praise(`Juste.`,this.point.clone().addScaledVector(nL,o?pL:0)):this.#e.say(a),a===void 0&&!o?this.#e.made(i):this.#d={deed:i,lasts:a===void 0?dL:uL,seen:0}}cancel(){this.#l!==void 0&&(this.#l=void 0,this.#c--,this.#e.sound.turn(0),this.#_(this.#s))}guide(){if(this.#l!==void 0||this.#p)return[];let e=this.#e.stage.spotOf(this.point);return[this.#e.marks?e:CA(e,0,EI)]}key(e,t){if(e!==`Enter`&&e!==` `)return!1;let n={x:0,y:0,finger:!1,time:performance.now()/1e3};return t?this.#l===void 0&&this.down(n,this.#t.id):this.up(n),!0}tick(e){this.#u=e;let{overlay:t,stage:n,sound:r,toolbox:i}=this.#e,a=this.#l===void 0?this.#s:this.#g(performance.now()/1e3),o=n.spotOf(this.point);if(t.put(this.#t.id,o),t.put(`gauge`,o),t.element(`gauge`)?.style.setProperty(`--measure`,String(a/Tw(this.#t).limit)),this.#m(eT(this.#t,a)),this.#l!==void 0){let e=this.#f===`right`&&!this.#e.marks;this.#t.kind!==`oil`&&!e?r.turn(this.#t.kind===`tighten`?.4+a*.5:.25):r.turn(0),this.#_(a)}let{pinches:s}=Tw(this.#t);if(s!==void 0&&this.#h(a>s),this.#a=H.damp(this.#a,this.#l===void 0?eL:0,24,e),this.#d===void 0){let e=this.#i();i.hold(aL[this.#t.kind],this.#t.id,{...e,tip:e.tip.addScaledVector(e.toward,this.#a)})}else this.#d.seen+=e,this.#d.seen>this.#d.lasts&&this.#e.made(this.#d.deed)}leave(){this.#e.sound.turn(0),this.#n!==void 0&&this.#e.fade(this.#n)}#m(e){if(e===this.#f)return;this.#f=e;let{overlay:t,sound:n,marks:r}=this.#e;t.element(`gauge`)?.setAttribute(`data-zone`,e),e===`right`&&this.#l!==void 0&&(r&&n.ready(),this.#e.whisper(cL[this.#t.kind]))}#h(e){let{movement:t,run:n}=this.#e,r=this.#d===void 0?rE(n).swing:rO(n,this.#d.deed);t.fullAmplitude=e&&this.#l!==void 0?lL*r:r}#g(e){let t=Math.max(0,e-(this.#l??e)),{run:n,marks:r}=this.#e;return sT(this.#t,{serial:n.serial,isByEye:!r},this.#s,t)}#_(e){let t=this.#t;if(t.kind===`oil`){let{tooMuch:n}=Tw(t),r=this.#r*Math.cbrt(e),i=e>n?TI+(e-n)*1.6:1;this.#o=r*.6/i,this.#n?.scale.set(r*i,r*i,this.#o);return}if(t.kind===`press`&&Ew(t,e)===`over`){for(let[e,n]of tN(t.part))this.#o=n[2],this.#e.watch.place(e,{offset:n,turn:0});return}let{enough:n,tooMuch:r}=Tw(t);this.#o=(t.kind===`press`?t.from:wM)*Math.max(0,1-e/n);let{offset:i,turn:a}=rN(t.part,this.#o),o=t.kind===`tighten`&&t.leftHanded?-1:1,s=t.kind===`tighten`?Math.max(0,e-r)*10*xI:0;this.#e.watch.place(t.part,{offset:i,turn:o*(a-s)})}#v(e){let t=new sg({color:`#f2c25a`,roughness:.04,clearcoat:1,transparent:!0,opacity:.72}),n=new Y(new bh(1,24,12),t);return n.position.copy(mL(this.#e,e)),this.#e.watch.root.add(n),n}};function _L(e){let[t]=[...e.deeds.filter(e=>gw(e.gesture).kind===`tighten`).flatMap(vT),...e.drops.map(CT)].filter(({swing:e})=>e>0).toSorted((e,t)=>t.swing-e.swing);return t&&`${t.one}. ${SD(t.effect)}`}var vL=1.7,yL=.8,bL=class{#e=0;#t=0;get speed(){return this.#t}wind(e){this.#e+=e}seize(){[this.#e,this.#t]=[0,0]}run(e){let t=vL*yL,n=vL*Math.sqrt(1-yL**2),[r,i,a]=[this.#e,this.#t,Math.exp(-1.36*e)],[o,s]=[Math.cos(n*e),Math.sin(n*e)/n];return this.#e=a*(r*o+(t*r-i)*s),this.#t=a*(i*o+(vL**2*r-t*i)*s),r-this.#e}},xL=[[0,`rgb(255 255 255 / 1)`],[.2,`rgb(255 255 255 / 1)`],[.24,`rgb(255 255 255 / 0.3)`],[.78,`rgb(255 255 255 / 0.3)`],[.82,`rgb(255 255 255 / 0.95)`],[.94,`rgb(255 255 255 / 0.95)`],[1,`rgb(255 255 255 / 0)`]],SL=[[0,`rgb(255 255 255 / 1)`],[.2,`rgb(255 255 255 / 1)`],[.24,`rgb(255 255 255 / 0.35)`],[.86,`rgb(255 255 255 / 0.5)`],[1,`rgb(255 255 255 / 0)`]],[CL,wL]=[`#d9b266`,`#a9abad`],[TL,EL]=[1400,6e3],eR=.25,tR=class{#e;#t=new Co;#n;constructor(e){this.#e=e,this.#n=[this.#r(`roue_moyenne`,CL,xL),this.#r(`roue_seconde`,CL,xL),this.#r(`roue_echappement`,wL,SL)],e.watch.root.add(this.#t)}tick(e){for(let{wheel:t,disc:n,pace:r}of this.#n){let i=H.smoothstep(Math.abs(e)*r,TL,EL);n.material.opacity=i,this.#e.watch.show([t],{opacity:H.lerp(1,eR,i)})}}dispose(){this.tick(0),this.#t.removeFromParent();for(let{disc:e}of this.#n)e.geometry.dispose(),e.material.map?.dispose(),e.material.dispose()}#r(e,t,n){let{radius:r,face:i}=nR(this.#e.watch.shapeOf(e).positions),a=new Y(new vh(2*r,2*r),new og({color:t,map:uA(n),metalness:1,roughness:.4,transparent:!0,depthWrite:!1,side:2})),[o,s,c]=u(e).position;return a.position.set(o,s,c+i),this.#t.add(a),{wheel:e,disc:a,pace:Math.abs(v.get(e)?.ratio??0)}}};function nR(e){let[t,n]=[0,0];for(let r=0;r<e.length;r+=3){let[i=0,a=0,o=0]=[e[r],e[r+1],e[r+2]],s=Math.hypot(i,a);(s>1.001*t||s>.999*t&&o<n)&&([t,n]=[s,o])}return{radius:t,face:n}}var rR=.75,iR=1.6,aR=class{bench;gesture;point;#e;#t;#n;#r=0;#i=0;#a=0;constructor(e,t,n=iR){this.bench=e,this.gesture=t,this.#e=n,this.#t=-e.movement.mechanism.winding,this.point=e.toTable(new Sj(e.watch,[`couronne`]).center),e.show({targets:[{id:t.id,label:`Tourner la couronne`}],gauge:{from:1,to:1,limit:1}})}down({x:e}){this.#n=e}move({x:e}){if(this.#n===void 0)return;let t=(this.#n-e)/this.bench.stage.scaleAt(this.point);this.#n=e,t>0?this.#s(t):this.#c(-t)}up(){this.#n=void 0}guide(){let e=this.bench.stage.spotOf(this.point);return this.#n===void 0&&!this.isWound?[CA(e,70),CA(e,-70)]:[]}key(e,t){return!t||![`ArrowLeft`,`Enter`,` `].includes(e)?!1:(this.#s(rR*1.5),!0)}tick(e){let{stage:t,overlay:n,movement:r,sound:i}=this.bench,a=this.#r;this.#r+=(this.#i-a)*(1-Math.exp(-22*e)),r.wind(this.#t+this.#r),Math.floor(this.#r/6)>Math.floor(a/6)&&i.tooth();let o=t.spotOf(this.point);n.put(this.gesture.id,o),n.put(`gauge`,o),n.element(`gauge`)?.style.setProperty(`--measure`,String(this.share)),this.isWound&&this.end()}get share(){return this.#r/this.#o}get isWound(){return this.#r>this.#o-.2}finish(){this.#i=this.#o}end(){this.bench.made({gesture:this.gesture.id})}get#o(){return this.gesture.teeth*6}#s(e){let t=1+(this.#e-1)*(this.#i/this.#o);this.#i=Math.min(this.#o,this.#i+e/rR/t*6)}#c(e){this.#a+=e,this.#a<1||(this.#a=0,this.bench.sound.slip())}},oR=.65,sR=.6,cR=600,lR={lasts:3.4,from:.5},uR=class extends aR{#e=new bL;#t;#n;#r;#i=0;#a=0;#o=!1;#s=!1;#c;constructor(e,t){super(e,t,1),this.#t=new tR(e),this.#n=_L(e.run),this.#r=t.teeth*6/Math.abs(v.get(`tambour_barillet`)?.ratio??1)}down(e){super.down(e),(this.#c??0)>lR.from&&this.#d()}tick(e){this.#s||super.tick(e),this.#u(e),this.#c===void 0?this.#s&&(this.#o||this.#e.speed<0)&&this.#l():(this.#c+=e,this.#c>lR.lasts&&this.#d())}leave(){this.bench.sound.whirr(0),this.#t.dispose()}end(){this.#s=!0,this.bench.show({targets:[],gauge:void 0}),this.bench.stage.look(sk,1.2)}#l(){this.#c=0,this.#n===void 0?this.bench.show({card:{todo:`Elles reculent un peu : rien ne frotte.`,why:`Tout est libre, du ressort à la dernière roue.`}}):(this.bench.show({card:{todo:`Elles s’arrêtent net : quelque chose frotte.`,why:``}}),this.bench.say(this.#n))}#u(e){let{train:t,sound:n,stage:r}=this.bench;this.share>oR&&!this.#o&&(this.finish(),this.#e.wind(this.share*this.#r-this.#i),this.#i=this.share*this.#r);let i=this.#e.run(e);t.turn(i),this.#a+=i,this.#n!==void 0&&!this.#o&&this.#a>sR*this.#r&&(this.#o=!0,this.#e.seize(),n.seize(),r.sink(.12));let{speed:a}=this.#e;this.#t.tick(a),n.whirr(Math.min(1,Math.abs(a)/cR))}#d(){this.bench.train.settle(),this.bench.made({gesture:this.gesture.id})}},dR=-3,fR=.02,[pR,mR]=[6,26],hR=.12,gR=1/240,_R=class{#e;#t;#n;#r;#i=0;constructor(e){this.#e=e,this.#t=e,this.#n=e,this.#r=e}get height(){return this.#r}get softness(){return Math.min(1,Math.max(0,(mR-this.#i)/(mR-pR)))}lower(e){this.#t=Math.min(this.#e,Math.max(dR,this.#t-e))}advance(e){let t=Math.ceil(e/gR),n=e/t;for(let e=1;e<=t&&this.#r>0;e++){let r=this.#n+(this.#t-this.#n)*e/t,i=(this.#r-r)*(1-Math.exp(-16*n));this.#i=Math.max(i/n,this.#i*Math.exp(-n/hR)),this.#r=this.#r-i<fR?0:this.#r-i}this.#n=this.#t}},vR=.45,yR=.3,bR=.6,xR={lasts:4,pace:.2,loudness:3},SR={lasts:3,lamp:25},CR=3,wR=new ea,TR=class{#e;#t;#n;point;#r;#i;#a;#o;constructor(e,t){this.#e=e,this.#t=t,this.#n=new Sj(e.watch,t.parts),this.point=e.toTable(this.#n.center.clone()),this.#r=new _R(t.from),this.#i=new xP(e,this.#n),e.show({targets:[{id:t.id,label:`Descendre le balancier`}]})}down({y:e}){this.#o===void 0?this.#a=e:this.confirm()}move({y:e}){this.#a!==void 0&&(this.#r.lower((e-this.#a)/this.#e.stage.scaleAt(this.point)*vR),this.#a=e)}up(){this.#a=void 0}guide(){let e=this.#e.stage.spotOf(this.point);return this.#a===void 0&&this.#o===void 0?[e,CA(e,0,130)]:[]}key(e,t){return this.#o!==void 0&&t&&(e===`Enter`||e===` `)?(this.confirm(),!0):e!==`ArrowDown`&&e!==`ArrowUp`?!1:(t&&this.#r.lower(e===`ArrowDown`?yR:-.3),!0)}confirm(){(this.#o??0)>CR&&this.#e.made(this.#s)}tick(e){if(this.#o!==void 0){let t=this.#o;this.#o+=e,t<=CR&&this.#o>CR&&this.#e.show({confirm:`Continuer`}),this.#l(this.#o-bR);return}let{stage:t,overlay:n,watch:r}=this.#e;this.#r.advance(e);let{height:i}=this.#r;for(let e of this.#n.parts)r.place(e,rN(e,i));n.put(this.#t.id,t.spotOf(this.point)),this.#i.follow({at:this.point.clone().add(new W(0,0,i)),lean:wR,scale:1}),i===0&&this.#c()}leave(){Object.assign(this.#e.beating,{pace:1,loudness:1})}get#s(){return{gesture:this.#t.id,measure:this.#r.softness}}#c(){let{stage:e,sound:t,movement:n,run:r}=this.#e,i=aO(r,this.#s);n.fullAmplitude=rO(r,this.#s);let a=i!==void 0;this.#o=0,this.#i.open(),t.seat(a?22:8),a&&e.sink(.4),this.#e.show({targets:[],moment:{title:`La montre vit.`,...a?{line:i}:null,why:`Au ralenti d’abord, puis à son vrai rythme : cinq battements par seconde.`}}),e.look(ak,SR.lasts,SR.lamp)}#l(e){let{movement:t,train:n,beating:r}=this.#e;if(n.fork=e<0?5*N(-e/bR):void 0,e<0)return;let i=N(e/xR.lasts);r.pace=H.lerp(xR.pace,1,i),r.loudness=H.lerp(xR.loudness,1,i),t.running||t.start()}},ER=`ancre`,ez=26,tz=1.75,nz=.07,rz=4,iz=.8,az=1,oz=new W(.72,.12,.68).normalize(),sz=new W(0,0,1),cz=class{#e;#t;point;#n;#r=1;#i;#a;#o=0;#s=0;#c;#l=5;#u=0;#d=0;constructor(e,t){this.#e=e,this.#t=t,this.#n=lz(e.watch.shapeOf(ER).positions),this.point=e.toTable(new W(...u(ER).position).setZ(this.#n.z)),e.show({targets:[{id:t,label:`Pousser la fourchette`}]})}down({x:e,y:t}){this.#i={x:e,y:t}}move({x:e,y:t}){if(this.#i===void 0)return;this.#a={x:e,y:t};let[n,r]=this.#p,i={x:r.x-n.x,y:r.y-n.y},a=((e-this.#i.x)*i.x+(t-this.#i.y)*i.y)/Math.hypot(i.x,i.y);a<0&&(this.#i={x:e,y:t}),this.#o=H.clamp(a/ez,0,1)}up(){this.#i=void 0,this.#o=0}guide(){if(this.#i!==void 0||this.#f)return[];let[e,t]=this.#p,n=52/Math.hypot(t.x-e.x,t.y-e.y);return[e,CA(e,(t.x-e.x)*n,(t.y-e.y)*n)]}key(e,t){return e!==`Enter`&&e!==` `&&!(e in dP)?!1:(t&&(this.#o=1),!0)}tick(e){let{stage:t,overlay:n,toolbox:r}=this.#e;if(this.#d+=e,this.#f&&this.#d>iz){this.#e.made({gesture:this.#t});return}let i=this.#c===void 0?this.#h(e):this.#g(this.#c+e);this.#e.train.fork=i,n.put(this.#t,t.spotOf(this.#m(i))),this.#l=H.damp(this.#l,i,14,e),r.tweezers.gap=az,r.hold(`tweezers`,this.#t,{tip:this.#m(this.#l),toward:oz,across:this.#m(this.#l).sub(this.point).cross(sz).cross(oz)})}get#f(){return this.#u===rz}get#p(){let{stage:e}=this.#e;return[e.spotOf(this.#m(this.#r*5)),e.spotOf(this.#m(-this.#r*5))]}#m(e){let{position:t,axis:n}=u(ER),r=this.#n.clone().applyAxisAngle(new W(...n),H.degToRad(e));return this.#e.toTable(r.add(new W(...t)))}#h(e){return this.#s=H.damp(this.#s,this.#f?0:this.#o,40,e),this.#s>.96?(this.#c=0,this.#s=0,this.#o=0,this.#r*(5-tz)):this.#r*(5-tz*this.#s)}#g(e){this.#c=e;let t=Math.min(1,e/nz),n=this.#r*H.lerp(5-tz,-5,t**2);if(t<1)return n;this.#c=void 0,this.#r=-this.#r,this.#o=0,this.#i&&=this.#a,this.#d=0;let{train:r,sound:i}=this.#e;return r.beat(),i.jump(this.#u),this.#e.praise(this.#u%2==0?`Tic.`:`Tac.`,this.#m(n)),this.#u++,n}};function lz(e){let[t,n]=[new W,new W];for(let r=0;r<e.length;r+=3)n.set(e[r]??0,e[r+1]??0,e[r+2]??0),Math.hypot(n.x,n.y)>Math.hypot(t.x,t.y)&&t.copy(n);return t}var uz=.148,dz=-.95,fz=new W(0,0,-1),pz=1.6,mz=.09;function hz(e,t,n){let r=0;for(let i=0;i<e.length;i+=3){let[a=0,o=0,s=0]=[e[i],e[i+1],e[i+2]];s>=t&&s<=n&&(r=Math.max(r,Math.hypot(a,o)))}return r}var gz=e=>{let t=1/0;for(let n=2;n<e.length;n+=3)t=Math.min(t,e[n]??0);return t},_z={transparent:!0,depthTest:!1,depthWrite:!1},vz=class{wheel;radius;point;#e;#t;#n=new U;#r=new U;#i;#a=new wo;#o;#s;#c;#l;#u=!1;#d=0;constructor(e,t,n,r){this.#e=e,this.wheel=t;let{positions:i}=e.watch.shapeOf(t),a=gz(i);this.radius=hz(i,a,a+.1),this.#i=hz(e.watch.shapeOf(n).positions,-1,1)-this.radius-.02;let{serial:o}=e.run,s=bw(o,`${t}/angle`,0,2*Math.PI);this.#n.set(Math.cos(s),Math.sin(s)).multiplyScalar(this.#i),this.#r.copy(this.#n);let[c,l,d]=u(n).position;this.#t=new W(c,l,d-uz-r),this.point=e.toTable(this.#t.clone()),this.#c=new Y(new ip(this.radius+.015,32),new su({..._z,color:`#14030a`,side:2})),this.#s=new Y(new yh(this.radius+.075,this.radius+.095,48),new su({..._z,color:fM,toneMapped:!1,side:2})),this.#o=new Y(new bh(this.radius,24,12),new og({..._z,color:`#dcd8d8`,metalness:1,roughness:.2}));for(let[e,t]of[this.#c,this.#s,this.#o].entries())t.renderOrder=10+e;this.#a.position.copy(this.#t),this.#a.add(this.#c,this.#s,this.#o),e.watch.root.add(this.#a)}get isIn(){return this.#l!==void 0}get left(){return this.#e.wayToTable(new W(-this.#r.x,-this.#r.y,0))}get reach(){return 1.2*this.radius+.015}push(e,t){let{x:n,y:r}=this.#e.wayToWatch(new W(e,t,0));this.#r.add(new U(n,r)).clampLength(0,this.#i)}tick(e){if(this.#d+=e,this.#l!==void 0){this.#l+=e,this.#n.multiplyScalar(Math.max(0,1-this.#l/mz));return}let t=this.#n.clone();this.#n.lerp(this.#r,1-Math.exp(-20*e));let n=this.#n.length()<this.reach,r=this.#u;if(this.#u=n,n)return this.#n.distanceTo(t)>pz*e?r?void 0:`over`:(this.#l=0,`in`)}show(e){let{x:t,y:n}=this.#n;this.#o.position.set(t,n,0),this.#c.visible=!this.isIn,this.#s.visible=e&&!this.isIn&&this.#e.marks,this.#s.material.opacity=.7+.25*Math.sin(this.#d*3.2);let{watch:r}=this.#e;r.place(this.wheel,P);let{position:i,quaternion:a}=r.objectOf(this.wheel),o=new ea().setFromUnitVectors(fz,new W(t,n,this.#t.z-dz).normalize());a.premultiply(o),i.z-=dz;let{x:s,y:c}=i.clone();i.set(0,0,i.z).applyQuaternion(o).add(new W(s,c,dz))}get tip(){return this.#e.toTable(new W(this.#n.x,this.#n.y,0).add(this.#t))}dispose(){this.#e.watch.place(this.wheel,P),this.#a.removeFromParent();for(let{geometry:e,material:t}of[this.#c,this.#s,this.#o])e.dispose(),t.dispose()}},yz=.45,bz=.05,xz=110,Sz=.6,[Cz,wz]=[.55,.8],[Tz,Ez]=[.12,1.2],eB=class{#e;#t;#n;point;#r=0;#i=wz;#a;#o=0;#s=!1;#c=``;constructor(e,t){this.#e=e,this.#t=t,this.#n=t.pivots.map(({wheel:n,jewel:r})=>new vz(e,n,r,t.from)),this.point=this.#l.point.clone(),e.show({targets:[{id:t.id,label:`Pousser l’axe`}],loupe:!0})}down({x:e,y:t}){this.#a={x:e,y:t}}move({x:e,y:t}){if(this.#a===void 0)return;let n=yz/this.#e.stage.scaleAt(this.point);this.#p((e-this.#a.x)*n,(this.#a.y-t)*n),this.#a={x:e,y:t}}up(){this.#a=void 0}key(e,t){let n=dP[e];return n!==void 0&&(t&&this.#p(n[0]*bz,n[1]*bz),!0)}guide(){if(this.#a!==void 0||!this.#u)return[];let{stage:e}=this.#e,[t,n]=[e.spotOf(this.#l.tip),e.spotOf(this.#l.point)],r=CA(t,0,xz);return[r,CA(r,(n.x-t.x)/yz,(n.y-t.y)/yz)]}tick(e){let{overlay:t,stage:n,sound:r}=this.#e,i=this.#l;this.#i>0&&(this.#i-=e,this.#u&&this.#m());let a=i.tick(e);a===`over`&&this.#e.say(`Trop vite : il a glissé par-dessus son trou.`),a===`in`&&(r.give(),this.#e.praise(u(i.wheel).label,i.point.clone().setY(i.point.y+Sz)));for(let e of this.#n)e.show(e===i);t.put(this.#t.id,n.spotOf(i.tip)),i.isIn&&(this.#o+=e,this.#r===this.#n.length-1?this.#f():this.#o>Cz&&this.#d())}leave(){for(let e of this.#n)e.dispose()}get#l(){let e=this.#n[this.#r];if(e===void 0)throw Error(`"${this.#t.id}" has no pivot ${this.#r}`);return e}get#u(){return this.#i<=0&&!this.#l.isIn}#d(){this.#r++,[this.#o,this.#i,this.#c]=[0,wz,``];let{point:e,radius:t}=this.#l;this.point.copy(e),this.#e.stage.look(dk([e.x,e.y,e.z],t),wz)}#f(){let{watch:e,sound:t,stage:n}=this.#e,r=H.clamp(this.#o/Tz-1,0,1);for(let t of this.#t.parts)e.place(t,rN(t,this.#t.from*(1-r**2)));r===1&&!this.#s&&(this.#s=!0,t.seat(24),n.sink(.3),this.#e.show({targets:[],loupe:void 0}),n.look(sk,Ez)),this.#o>Ez&&this.#e.made({gesture:this.#t.id})}#p(e,t){this.#u&&(this.#l.push(e,t),this.#m())}#m(){let{left:e,reach:t}=this.#l,n=[Math.abs(e.x)>.5*t&&(e.x>0?`à droite`:`à gauche`),Math.abs(e.y)>.5*t&&(e.y>0?`en haut`:`en bas`)].filter(e=>e!==!1),r=`Le trou est ${n.join(`, `)}.`;n.length!==0&&r!==this.#c&&(this.#c=r,this.#e.whisper(r))}},tB=7,nB=2.9,rB=4320,iB=rB/11,aB={goes:1.1,sees:1.2},oB=5,sB=90,cB=1.8,lB=.25,uB=class{#e;#t;point;#n;#r;#i=0;#a=0;#o=0;#s=0;#c=!1;#l;constructor(e,t){this.#e=e,this.#t=t,this.#n=xM(e.run),this.point=e.toTable(new Sj(e.watch,[`couronne`]).center),this.#m(!1),e.sound.snap()}down({x:e}){this.#r=e}move({x:e}){this.#r!==void 0&&(this.#u((this.#r-e)/this.#e.stage.scaleAt(this.point)),this.#r=e)}up(){this.#r=void 0}guide(){return this.#r!==void 0||this.#l!==void 0?[]:[CA(this.#d,70),CA(this.#d,-70)]}key(e,t){return e!==`ArrowLeft`&&e!==`ArrowRight`?!1:(t&&this.#u(e===`ArrowLeft`?tB/5:-1.4),!0)}tick(e){let{overlay:t,train:n,sound:r,watch:i}=this.#e;this.#o+=e;let a=this.#a;this.#a=H.damp(a,this.#i,16,e),n.setHands(this.#a);let o=Math.min(1,this.#o/lB)*EM,s=-H.radToDeg(this.#a/360*tB/nB);for(let e of TM)i.place(e,{offset:[0,o,0],turn:s});r.turn(Math.min(.35,Math.abs(this.#a-a)/60)),Math.floor(this.#a/iB)!==Math.floor(a/iB)&&this.#h(Math.round(this.#a/iB)),this.#p(e),t.put(this.#t,this.#d),t.put(`gauge`,this.#d),t.element(`gauge`)?.style.setProperty(`--measure`,String(H.clamp(this.#a/rB,0,1))),this.#a<4319||(this.#l===void 0&&this.#g(),this.#l=(this.#l??0)+e,this.#l>cB&&this.#n.length===0&&this.decline())}confirm(){this.#e.takeOff()}decline(){this.#e.made({gesture:this.#t})}leave(){this.#e.train.setHands(0),this.#e.sound.turn(0)}#u(e){this.#l===void 0&&(this.#i=H.clamp(this.#i+e/tB*360,0,this.#f))}get#d(){let{stage:e}=this.#e;return this.#c?CA(e.spotOf(new W(...e.view.target)),0,sB):e.spotOf(this.point)}get#f(){return this.#s<aB.goes?378.72727272727275:this.#c?this.#a+oB:rB}#p(e){this.#c&&(this.#s+=e),this.#s===0&&this.#a>347.72727272727275?this.#m(!0):this.#c&&this.#a>437.72727272727275&&this.#s>aB.goes+aB.sees&&this.#m(!1)}#m(e){this.#c=e;let t=[{id:this.#t,label:`Tourner la couronne`}];e?(this.#e.stage.look(lk,aB.goes),this.#e.show({gauge:void 0,card:{todo:`Regardez de côté, et continuez doucement : la grande doit passer au-dessus de la petite, sans la toucher.`,why:`Entre les deux, il doit rester la place d’une feuille de papier.`}})):(this.#e.show({targets:t,gauge:{from:1,to:1,limit:1},card:void 0}),this.#s>0&&this.#e.stage.look(ck))}#h(e){let t=this.#n[e%this.#n.length];t!==void 0&&(this.#e.sound.refuse(),this.#e.say(t.words))}#g(){if(this.#n.length===0){this.#e.show({card:{todo:`Minuit. Elles se retrouvent, sans s’être touchées.`,why:`Elles se croiseront ainsi onze fois en douze heures.`}});return}let e=this.#n.length===1;this.#e.show({card:{todo:this.#n.map(({words:e})=>e).join(` `),why:``},confirm:e?`Reposer l’aiguille`:`Reposer les aiguilles`,other:`Laisser ainsi`})}},dB=`tambour_barillet`,[fB,pB]=[45,130],mB=1.1,hB=5,gB=new ea,_B=class{#e;#t;point;#n;#r;#i;#a=new W;#o=0;#s=!1;constructor(e,t){this.#e=e,this.#t=t;let n=new Sj(e.watch,[dB]);this.point=e.toTable(n.center.clone()),this.#n=new xP(e,n),this.#r=new tR(e),e.show({targets:[{id:t,label:`Lancer le barillet`}]})}down(e){this.#i=e}move({x:e,y:t}){if(this.#i===void 0||this.#s)return;let n=this.#e.stage.scaleAt(this.point);this.#a.set((e-this.#i.x)/n,(this.#i.y-t)/n,0).clampLength(0,hB)}up(e){let t=this.#i;if(this.#i=void 0,t===void 0||this.#s)return;let n=Math.hypot(e.x-t.x,e.y-t.y);this.#c(n/Math.max(.05,e.time-t.time)/900)}guide(){let e=this.#e.stage.spotOf(this.point);return this.#s?[]:[CA(e,-30),CA(e,60)]}key(e,t){return e!==`Enter`&&e!==` `?!1:(t&&!this.#s&&this.#c(.6),!0)}tick(e){let{stage:t,overlay:n,sound:r,train:i}=this.#e;n.put(this.#t,t.spotOf(this.point)),this.#s?(this.#o*=Math.exp(-e/mB),i.turn(this.#o*e),this.#r.tick(this.#o),r.turn(this.#o/pB),this.#o>2.5||(this.#o=0,i.settle(),this.#e.made({gesture:this.#t}))):this.#n.follow({at:this.point.clone().add(this.#a),lean:gB,scale:1})}leave(){this.#e.sound.turn(0),this.#r.dispose()}#c(e){this.#s=!0,this.#n.open(),this.#o=fB+(pB-fB)*Math.min(1,e),this.#e.sound.pick()}},vB=15,yB=2.65,bB=.5*H.radToDeg(1/3.3),xB=4,SB=7,CB=1.4,wB=4.5,TB=.55,EB=[`tirette`,`vis_tirette`],eV=et.poseOf(`tirette`,d(45).order-.9)??P,tV=et.poseOf(`beliere`,d(46).order)?.turn??0,nV=class{#e;#t;point;#n;#r;#i;#a;#o=!1;#s;#c;constructor(e,t){this.#e=e,this.#t=t,this.#n=t.kind===`pull`?EM:vB,this.#r=this.#n,this.#a=t.kind===`pull`?0:vE(e.run.serial),this.#i=this.#a,this.point=e.toTable(new Sj(e.watch,t.parts).center),this.point.y+=6,this.#m(eV),e.show({targets:[{id:t.id,label:t.kind===`pull`?`Tirer la tige`:`Enfoncer la tige`}]})}down({x:e,y:t}){this.#s={x:e,y:t}}move({x:e,y:t}){if(this.#s===void 0)return;let n=this.#e.stage.scaleAt(this.point);this.#f((e-this.#s.x)/n*bB),this.#u((this.#s.y-t)/n),this.#s={x:e,y:t}}up(){this.#s=void 0,this.#t.kind===`pull`&&this.#r>wB&&(this.#r=vB)}guide(){if(this.#s!==void 0||this.#c!==void 0)return[];if(this.#o){let e=this.#e.stage.spotOf(this.#l);return[CA(e,-45),CA(e,45)]}let[e,t]=[0,vB].map(e=>{let{x:t,y:n,z:r}=this.point;return this.#e.stage.spotOf(new W(t,n+e,r))});return e===void 0||t===void 0?[]:this.#t.kind===`pull`?[e,t]:[t,e]}key(e,t){let n=dP[e];return n!==void 0&&(t&&(this.#f(n[0]*xB),this.#u(n[1]*2)),!0)}tick(e){let{stage:t,overlay:n,sound:r}=this.#e;if(this.#n=H.damp(this.#n,this.#r,18,e),this.#i=H.damp(this.#i,this.#a,24,e),n.put(this.#t.id,t.spotOf(this.#l)),this.#t.kind===`pull`){if(this.#m(eV),this.#n<14.7)return;r.snap(),this.#e.made({gesture:this.#t.id})}else{if(this.#c===void 0){if(this.#m(eV),!this.#o&&this.#r===yB&&this.#n<2.6999999999999997&&this.#p(),this.#n>.03)return;this.#c=0,r.snap()}this.#c+=e,this.#m(P),this.#e.watch.place(`beliere`,{offset:P.offset,turn:tV*(1-N(this.#c/TB))}),this.#c<TB||(r.latch(),this.#e.made({gesture:this.#t.id}))}}leave(){for(let e of EB)this.#e.watch.place(e,P)}get#l(){return this.point.clone().add(new W(0,this.#n,0))}#u(e){this.#r=H.clamp(this.#r+e,0,vB),this.#t.kind!==`pull`&&(this.#r<yB&&!bE(this.#a)?this.#r=yB:this.#r<CB&&this.#d())}#d(){this.#a=yE(this.#a),this.#r=0}#f(e){if(this.#t.kind===`pull`||this.#r===0)return;let t=Math.floor(this.#a/SB);this.#a+=e,this.#n>2.85||(Math.floor(this.#a/SB)!==t&&this.#e.sound.give(),bE(this.#a)&&this.#d())}#p(){this.#o=!0,this.#e.sound.seat(4),this.#e.show({card:{todo:`Elle bute. Faites rouler la couronne d’un côté ou de l’autre, jusqu’au clic.`,why:`Le bout de sa tige est carré, et cherche un trou carré.`}})}#m(e){let{watch:t}=this.#e;for(let e of this.#t.parts)t.place(e,{offset:[0,this.#n,0],turn:this.#i});for(let n of EB)t.place(n,e)}},rV=class{#e;#t;constructor(e,t){this.#e=e,this.#t=t,e.show({targets:[],confirm:`Lancer la mesure`})}key(e,t){return e!==`Enter`&&e!==` `?!1:(t&&this.confirm(),!0)}confirm(){this.#e.made({gesture:this.#t})}},iV=[`fond`,`fermer_fond`,`controle`],aV=[`lunette`,`fermer_lunette`,`retourner_boite`,`controle`],oV=new Map([[`balancier`,{aside:iV,again:[`vis_coq`,`repere`,`reglage`]}],[`vis-coq`,{aside:iV}],[`reglage`,{aside:iV}],[`poussieres`,{aside:aV}],[`lunette`,{aside:aV}],[`repere`,{aside:iV,again:[`reglage`]}],[`huile-fine`,{aside:iV}],[`aiguille-heures`,{aside:[...aV,`aiguille_minutes`,`viser_aiguille_minutes`,`chasser_aiguille_minutes`]}],[`aiguille-minutes`,{aside:aV}],[`aiguille-seconde`,{aside:aV}]]),sV=e=>e.flatMap(({gestures:e})=>e.map(({id:e})=>e));function cV({course:e},t){let n=pw(e),r=n.findIndex(({gestures:e})=>e.some(e=>e.id===t)),i=n[r];if(i===void 0)throw Error(`No card of the course "${e}" has the gesture "${t}"`);return{again:[],aside:sV(n.slice(r+1)),...oV.get(i.id),card:i}}function lV(e,t){let{card:n,again:r,aside:i}=cV(e,t),a=new Set([...sV([n]),...r]),o=new Set(i.filter(e=>!a.has(e))),s=t=>({deeds:e.deeds.filter(({gesture:e})=>t(e)),drops:e.drops.filter(({gesture:e})=>t(e))}),{left:c,...l}=e,u=t=>e.deeds.find(e=>e[t]!==void 0)?.[t]??0,d=n.id===`reglage`?u(`rate`):c;return{...l,...s(e=>!a.has(e)&&!o.has(e)),aside:s(e=>o.has(e)),before:rE(e).rate,found:n.id===`repere`?{rate:u(`rate`),offbeat:u(`offbeat`)}:void 0,...d!==void 0&&!r.includes(`reglage`)&&{left:d}}}function uV({aside:e,...t}){return e===void 0?t:{...t,deeds:[...t.deeds,...e.deeds],drops:[...t.drops,...e.drops]}}var dV=e=>e.regulation!==void 0&&iE(e)&&dE(e.regulation.without,e),fV=e=>0-rE(uV(e)).rate;function pV(e,t){let n=fV(e);return nE(n)?{todo:`Ramenez la ligne à plat : faites rouler la molette, puis validez.`,why:`Couchée, elle ${t<0?`perd`:`gagne`} déjà ${_D(t)} par jour : cela ne vient pas d’un frottement, mais de la raquette.`}:{todo:`Amenez la ligne à ${gD(n)} par jour : faites rouler la molette, puis validez.`,why:`Pendue, elle perd ${_D(n)} par jour de plus que couchée : son balancier frotte davantage. À l’atelier, on cherche d’abord ce qui frotte. La raquette rattrape le retard, elle ne rend pas l’élan.`}}var mV={beat:{label:`Repère`,ends:[``,``],limit:cT,refusal:()=>`Elle boite encore. Rapprochez les points bleus et les points rouges, jusqu’à ne faire qu’une ligne.`},regulate:{label:`Raquette`,ends:[`Retard`,`Avance`],limit:15,refusal:e=>`Elle ${e<0?`perd`:`gagne`} encore ${Math.round(Math.abs(e))} secondes par jour. Faites rouler la molette.`}},hV=new Intl.NumberFormat(`fr-FR`,{maximumFractionDigits:1}),gV=.05;function _V(e,t){let n=Math.abs(t)<gV;return e===`beat`?n?`Une seule ligne`:`Deux lignes : ${hV.format(Math.abs(t))} ms d’écart, les tics ${t>0?`au-dessus`:`au-dessous`}`:n?`Ligne à plat`:`La ligne ${t>0?`monte : avance`:`descend : retard`} de ${_D(t)} par jour`}function vV(e,{found:t,left:n},r){return t===void 0?e===`beat`?void 0:n:e===`beat`?t.offbeat:t.rate+r.rate/4}var yV=class{#e;#t;#n;#r;#i;point;#a;#o=0;#s=0;#c=``;constructor(e,t,n){this.#e=e,this.#t=n,this.#n=t,this.#r=vM(e.run.serial),this.#i=new CO(e.overlay),this.point=e.toTable(new Sj(e.watch,[`raquette`]).center);let{run:r}=e;this.#a=r.left===void 0?0:fV(r);let i=vV(t,r,this.#r);i!==void 0&&(this.#o=this.#s=i-(t===`beat`?this.#r.offbeat:this.#r.rate)),t===`regulate`&&r.left!==void 0&&e.show({card:pV(r,r.left)}),this.#l()}slide(e){let t=this.#u===this.#a;this.#o=e,this.#n===`regulate`&&!t&&this.#u===this.#a&&this.#e.sound.tooth(),_V(this.#n,this.#u)!==this.#c&&this.#l()}confirm(){let[e,{limit:t,refusal:n}]=[this.#u,mV[this.#n]];Math.abs(e)>t?(this.#e.sound.refuse(),this.#e.say(n(e))):this.#e.made({gesture:this.#t,...this.#n===`beat`?{offbeat:e}:{rate:e}})}tick(e){let{watch:t,movement:n}=this.#e;this.#s=H.damp(this.#s,this.#o,14,e);for(let[e,n]of oN(this.#n,this.#s))t.place(e,n);let r=this.#n===`beat`,{deeds:i,found:a}=this.#e.run,o=i.find(e=>e.offbeat!==void 0)?.offbeat??0,[s,c]=r?[a?.rate??this.#r.rate,this.#u]:[this.#u,o];n.beatError=c/iN.beat,this.#i.print(e,{rate:s,offbeat:c,swing:280})}#l(){this.#c=_V(this.#n,this.#u);let{label:e,ends:t}=mV[this.#n],{range:n,step:r,pace:i}=_M[this.#n];this.#e.show({targets:[],confirm:`Valider`,slider:{label:e,min:-n,max:n,step:r,pace:i,value:this.#o,ends:t,text:this.#c}})}get#u(){let{rate:e,offbeat:t}=this.#r,n=Math.round(((this.#n===`beat`?t:e)+this.#o)*100)/100;return this.#n===`beat`?n:bM(n,this.#a)}},bV=.22,xV=class{#e;#t;#n;#r=0;#i=0;constructor(e,t){this.#e=e,this.#t=t,e.show({targets:[],confirm:`Retourner`})}down({x:e}){Math.abs(this.#i)<1&&(this.#n=e)}move({x:e}){this.#n!==void 0&&(this.#i=H.clamp((e-this.#n)/300,-.98,.98))}up(){this.#n!==void 0&&(this.#n=void 0,this.#i=Math.abs(this.#i)>bV?Math.sign(this.#i):0)}guide(){let e=this.#e.stage.spotOf(new W);return this.#i===0?[CA(e,-90),CA(e,110)]:[]}key(e,t){return[`ArrowLeft`,`ArrowRight`,`Enter`,` `].includes(e)?(t&&(this.#i=e===`ArrowLeft`?-1:1),!0):!1}confirm(){this.#i=1}tick(e){this.#r=H.damp(this.#r,this.#i,5.5,e),this.#e.tilt(this.#r),Math.abs(this.#i)!==1||Math.abs(this.#r)<.996||(this.#e.sound.seat(20),this.#e.made({gesture:this.#t}))}leave(){this.#e.tilt(0)}},SV={place:e=>new TP(e),tighten:(e,t)=>new gL(e,t),oil:(e,t)=>new gL(e,t),seat:(e,t)=>new eB(e,t),fit:(e,t)=>new aI(e,t),aim:(e,t)=>new xN(e,t),press:(e,t)=>new gL(e,t),lower:(e,t)=>new TR(e,t),close:(e,t)=>new sF(e,t),spin:(e,{id:t})=>new _B(e,t),rock:(e,{id:t})=>new cz(e,t),wind:(e,t)=>new aR(e,t),letRun:(e,t)=>new uR(e,t),beat:(e,{kind:t,id:n})=>new yV(e,t,n),regulate:(e,{kind:t,id:n})=>new yV(e,t,n),turnOver:(e,{id:t})=>new xV(e,t),check:(e,{id:t})=>new uB(e,t),pull:(e,t)=>new nV(e,t),push:(e,t)=>new nV(e,t),dust:(e,{id:t})=>new SF(e,t),time:(e,{id:t})=>new rV(e,t)};function CV(e,t){return(0,SV[t.kind])(e,t)}var wV=[`up`,`down`,`hung`],TV=[`minutes`,`hours`,`seconds`,`regulator`,`beat`,`pivot`,`oil`,`escape`],EV={minutes:{name:`L’aiguille des minutes`,hint:`Elle passe à un dixième de millimètre au-dessus de celle des heures.`,gesture:`chasser_aiguille_minutes`},hours:{name:`L’aiguille des heures`,hint:`À chaque heure pile, elle tombe sur son chiffre. De cinq à sept heures, la petite seconde tourne sous sa pointe.`,gesture:`chasser_aiguille_heures`},seconds:{name:`La petite seconde`,hint:`Elle fait un tour par minute, à un cheveu de son cadran.`,gesture:`chasser_aiguille_seconde`},regulator:{name:`La raquette`,hint:`Elle fait avancer ou retarder la montre.`,gesture:`reglage`},beat:{name:`Le porte-piton`,hint:`Il règle le repère : autant de temps du tic au tac que du tac au tic.`,gesture:`repere`},pivot:{name:`Le balancier`,hint:`Couchée, la montre le fait reposer sur un seul de ses deux pivots.`,gesture:`descendre_balancier`},oil:{name:`L’huile`,hint:`Sans elle, les axes frottent, et le balancier met du temps à trouver son élan.`,gesture:`huile_rubis_seconde_haut`},escape:{name:`La roue d’échappement`,hint:`La plus rapide du rouage : dix tours par minute.`,gesture:`roue_echappement`}},eH=[`minutes`,`hours`,`misaimed`,`seconds`,`regulator`,`beat`,`pivot`,`oil`,`escape`],tH=(e,t)=>1-Math.exp(-e/t),nH=(e,t)=>n=>t*(2*yw(e,`beat ${Math.round(n*5)}`)-1),rH=43200/11,iH=18068,aH=[1,2,3,4,8,9,10,11],oH=e=>3600*(aH[5*e%aH.length]??0),sH={minutes:{part:`minutes`,truth:`Trop basse, elle a accroché celle des heures en passant dessus.`,gesture:`chasser_aiguille_minutes`,spoilt:()=>({measure:1.25}),shows:e=>Math.round(rH*Math.floor(bw(e,`meeting`,1,11))),stops:!0},hours:{part:`hours`,truth:`Trop basse, elle a arrêté la petite seconde en passant au-dessus d’elle.`,gesture:`chasser_aiguille_heures`,spoilt:()=>({measure:1.25}),shows:()=>iH,stops:!0},misaimed:{part:`hours`,truth:`Elle avait été posée à côté du XII : à l’heure pile, elle tombait entre deux chiffres.`,gesture:`viser_aiguille_heures`,spoilt:(e,t)=>({aim:(yw(e,`way`)<.5?-1:1)*bw(e,`aim`,11,15)*((1+t)/2)}),shows:oH},seconds:{part:`seconds`,truth:`Elle touchait son cadran d’un côté : la ligne tombait d’un cran à chaque tour.`,truthAtRest:`Elle touchait son cadran d’un côté.`,gesture:`chasser_aiguille_seconde`,spoilt:()=>({measure:1.25}),trouble(e,t,n){if(e===`down`)return{};let r=bw(t,`starts`,0,60),i=e=>Math.max(0,-Math.cos(2*Math.PI*(e+r)/60)),a=(e===`up`?95:42)*n;return{gains:e=>-a*i(e),...e===`up`&&{robs:e=>10+28*n*i(e)}}}},regulator:{part:`regulator`,truth:`La raquette avait bougé : la ligne penchait, la même dans toutes les positions.`,gesture:`reglage`,spoilt:(e,t)=>({rate:Math.round(Math.sign(vM(e).rate)*bw(e,`rate`,40,90)*t)})},beat:{part:`beat`,truth:`Le repère était faux : deux lignes, une pour les tics, une pour les tacs.`,gesture:`repere`,spoilt:(e,t)=>({offbeat:Math.sign(vM(e).offbeat)*bw(e,`offbeat`,2.6,4)*((1+t)/2)})},pivot:{part:`pivot`,truth:`Un de ses pivots était marqué : il peinait dès qu’il reposait dessus. Axe neuf.`,gesture:`descendre_balancier`,spoilt:()=>({measure:.3}),trouble:(e,t,n)=>e===`down`?{robs:e=>bw(t,`marked`,38,70)*n*tH(e,14),shift:nH(t,1.5)}:{}},oil:{part:`oil`,truth:`Deux rubis étaient à sec : la ligne plongeait à chaque retournement.`,gesture:`huile_rubis_seconde_haut`,spoilt:()=>({measure:1.4}),trouble:(e,t)=>({robs:e=>bw(t,`dry`,38,78)+96*(1-tH(e,22))})},escape:{part:`escape`,truth:`Son axe était faussé : dix vagues par minute, une à chaque tour.`,gesture:`roue_echappement`,spoilt:()=>`dropped`,trouble:(e,t,n)=>({robs:()=>bw(t,`bent`,8,46),shift:e=>3.6*n*Math.sin(2*Math.PI*e/6)})}},cH=[[`regulator`],[`minutes`],[`beat`],[`seconds`],[`pivot`],[`hours`],[`escape`],[`oil`],[`misaimed`],[`minutes`,`beat`],[`seconds`],[`regulator`,`misaimed`]],lH=4,uH=.7,dH=4,fH=24,pH=[[`hours`,`seconds`],[`escape`,`oil`],[`beat`,`pivot`]];function mH(e,t){let n=[e,t];return n.every(e=>sH[e].shows!==void 0)?!1:n.includes(`regulator`)?n.includes(`misaimed`):e!==t&&!pH.some(e=>e.every(e=>n.includes(e)))}var hH=e=>eH.toSorted((t,n)=>yw(e,`series/${t}`)-yw(e,`series/${n}`));function gH({faults:e,cards:t},n){let r=t.length<dH?[...t,...hH(n)]:t,i=r.filter(t=>!e.includes(t)),[a]=i;if(a===void 0)throw Error(`No fault is left for watch ${n}`);let o=e.length===1&&yw(n,`double`)<uH?i.find(e=>mH(a,e)):void 0,s=o===void 0?[a]:[a,o],c=new Set(s.map(e=>r.indexOf(e)));return{faults:s,cards:r.filter((e,t)=>!c.has(t))}}function _H(e){let t=cH[e-1];if(t!==void 0)return t;let n=new Set(cH.slice(eH.length).flat()),r={faults:cH.at(-1)??[],cards:hH(cH.length).filter(e=>!n.has(e))};for(let t=cH.length+1;t<=e;t++)r=gH(r,t);return r.faults}var vH=e=>e<=cH.length,yH=e=>1-.5*Math.min(1,Math.max(0,e-cH.length)/(fH-cH.length)),bH=18,xH=3;function SH(e){let t={...SE(e,`whole`),hasComeBack:!0};return{number:e,run:_H(e).reduce((t,n)=>function(e,t,n){let{gesture:r,spoilt:i}=sH[t],a=i(e.serial,n);return a===`dropped`?{...e,drops:[...e.drops,{gesture:r}]}:{...e,deeds:e.deeds.map(e=>e.gesture===r?{...e,...a}:e)}}(t,n,yH(e)),t),suspects:function(e){let t=new Set(cH.slice(0,Math.max(lH,e+1)).flat().map(e=>sH[e].part));return TV.filter(e=>t.has(e))}(e).map(e=>({id:e,name:EV[e].name,hint:EV[e].hint})),tried:[],opened:[]}}var CH=new Map(TV.map(e=>{let t=pw(`whole`).find(({gestures:t})=>t.some(t=>t.id===EV[e].gesture));return[e,new Set(t?.gestures.map(e=>e.id))]})),wH=(e,t)=>CH.get(e)?.has(t)===!0;function TH(e){let{regulation:t,offbeat:n,causes:r}=rE(e),i=e.deeds.find(({gesture:e})=>e===sH.misaimed.gesture)?.aim??0;return eH.filter(e=>e===`regulator`?Math.abs(t?.seconds??0)>xH:e===`beat`?n>cT:e===`misaimed`?!pE(i):r.some(({gesture:t})=>wH(e,t)))}var EH=(e,t)=>TH(e).some(e=>sH[e].part===t),eU=({run:e},t)=>EH(e,t),tU=({run:e},t)=>lV(e,EV[t].gesture),nU=(e,t)=>({...e,tried:[...e.tried,t]});function rU({opening:e,...t},n,r){if(e===void 0)throw Error(`Watch ${t.number} was not open`);let i={...t,was:t.run,run:n,opened:[...t.opened,e]};return TH(n).length===0?{...i,mendedIn:r}:i}var iU=({number:e,run:t,tried:n,opened:r})=>n.length===0&&r.length<=_H(e).length&&rE(t).causes.length===0;function aU({run:e,opened:t}){let n=t.at(-1);return n!==void 0&&EH(e,n)}function oU(e){let{was:t,run:n,opened:r}=e;if(t===void 0)return;if(aU(e))return`Le geste est à reprendre.`;let i=TH(n),a=TH(t).find(e=>sH[e].part===r.at(-1)&&!i.includes(e));if(a===void 0)return;let{truth:o,truthAtRest:s=o}=sH[a];return`${cU({number:e.number,run:t})===void 0?o:s}${i.length===0?``:` Il reste autre chose.`}`}var sU=({run:e})=>TH(e).every(e=>e===`misaimed`),cU=({number:e,run:t})=>{let n=TH(t).find(e=>sH[e].stops);return n&&sH[n].shows?.(e)},lU=e=>gw(EV[e].gesture).kind===`press`;function uU(e){let{suspects:t,tried:n,opened:r,mendedIn:i}=e;if(i!==void 0)return[];let a=cU(e)===void 0,o=t=>n.includes(t)||r.includes(t)&&!eU(e,t);return t.map(({id:e})=>e).filter(e=>(a||lU(e))&&!o(e))}var dU=({gesture:e})=>!TV.some(t=>wH(t,e));function fU({number:e,run:t},n){let{regulation:r,offbeat:i}=rE(t),a=TH(t).map(t=>sH[t].trouble?.(n,e,yH(e))??{}),o=(e,t)=>a.reduce((n,r)=>n+(r[e]?.(t)??0),0),{swing:s}=rE({...t,deeds:t.deeds.filter(dU),drops:t.drops.filter(dU)}),c=s-(n===`hung`?bH:0),l=bw(e,n,-1.5,1.5)+(r?.seconds??0);return{swing:e=>Math.max(150,c-o(`robs`,e)),gains:e=>l+o(`gains`,e),shift:e=>o(`shift`,e),offbeat:i}}function pU(e){let t=[],n=0;for(let r=0;r<600;r++){let i=r/5,a=r%2==1;n+=(e.gains(i)+lT(e.swing(i)))/86400/5*1e3,t.push({time:i,isTac:a,height:n-e.shift(i)+(a?-1:1)*e.offbeat/2})}return t}function mU(e){return{rate:(pU(e).at(-1)?.height??0)/1e3/120*86400,swing:e.swing(120)}}var hU=40,gU=3,_U={tic:`#1a2a6b`,tac:`#b5482a`},vU=.2;function yU(e){let{clientWidth:t,clientHeight:n}=e,r=e.getContext(`2d`);if(r===null||t===0)return;let i=Math.min(3,devicePixelRatio);return[e.width,e.height]=[Math.round(t*i),Math.round(n*i)],r.scale(i,i),r}function bU(e,{beats:t,share:n,before:r=[]}){let i=yU(e);if(i===void 0)return;let{clientWidth:a,clientHeight:o}=e,s=(e,t)=>{for(let[n,{isTac:r,height:s}]of e.slice(0,Math.round(t*e.length)).entries()){if(Math.floor(n/2)%gU!==0)continue;i.fillStyle=r?_U.tac:_U.tic;let t=((o/2-s/hU*o)%o+o)%o;i.beginPath(),i.arc(n/e.length*a,t,1.15,0,7),i.fill()}};i.globalAlpha=vU,s(r,1),i.globalAlpha=1,s(t,n)}var xU={minutes:{side:`dial`,on:`aiguille_minutes`,at:[0,13,0],lights:[`aiguille_minutes`]},hours:{side:`dial`,on:`aiguille_heures`,at:[0,5.6,0],lights:[`aiguille_heures`]},seconds:{side:`dial`,on:`aiguille_seconde`,at:[0,0,0],lights:[`aiguille_seconde`]},regulator:{side:`bridges`,on:`raquette`,at:[3,-.4,0],lights:[`raquette`]},beat:{side:`bridges`,on:`porte_piton`,at:[.2,3,0],lights:[`porte_piton`,`piton`]},pivot:{side:`bridges`,on:`coq`,at:[5.5,-7.7,0],lights:[`balancier`,...[`01`,`02`,`03`,`04`,`05`,`06`,`07`,`08`,`09`,`10`].map(e=>`vis_balancier_${e}`)]},escape:{side:`bridges`,on:`chaton_echappement`,at:[0,0,0],lights:[`roue_echappement`,`chaton_echappement`]},oil:{side:`bridges`,on:`chaton_seconde`,at:[0,0,0],lights:[`chaton_seconde`,`rubis_seconde_haut`]}},SU=4,CU=.8,wU=.6,TU={beats:[],share:0},EU={attitude:[0,0,0],target:[0,5.6,0],span:57},eW={up:{lying:{attitude:[-24,0,0],target:[0,4,0],span:54},upright:{attitude:[-24,0,0],target:[0,1,0],span:47}},down:{lying:{attitude:[-30,0,0],target:[3.5,-6,4],span:27},upright:{attitude:[-30,0,0],target:[5.4,-9.6,4],span:24}},hung:{lying:EU,upright:EU}},[tW,nW]=[3.6,44],rW=class{#e;#t;#n;#r=new Map;#i=new Map;#a=`up`;#o;#s=!0;#c=0;#l=0;#u=0;constructor(e,t){this.#e=e,this.#t=t,this.#n=cU(t),this.#n!==void 0&&e.movement.halt(),e.movement.setTime(this.#n??oH(t.number)),this.#d(`up`)}lay(e){this.#s=!1,e!==this.#a&&this.#d(e)}turnOver(){this.#s&&this.#l!==this.#_?this.lay(this.#a):this.lay(this.#a===`down`?`up`:`down`)}suspect(e){this.#s=!1,this.#b(0),this.#o=e,this.#e.sound.flit(.2),this.#S()}tick(e){let t=this.#u;this.#u+=e,t<CU&&this.#u>=CU&&this.#S(),this.#v(e),this.#y(),this.#b(.42+.18*Math.sin(this.#u*3.2)),this.#n===void 0&&this.#m(e),this.#h()}leave(){this.#b(0),this.#e.movement.beatError=0,this.#e.tilt(0)}#d(e){this.#a=e,this.#c=0,this.#o!==void 0&&xU[this.#o].side!==this.#g&&(this.#b(0),this.#o=void 0),this.#n===void 0&&!this.#r.has(e)&&this.#r.set(e,{beats:pU(fU(this.#t,e)),share:0,before:this.#p(e)}),this.#e.stage.look(this.#f(e),CU),this.#e.sound.flit(.4),this.#S()}#f(e){let{lying:t,upright:n}=eW[e];if(e!==`down`)return{lying:t,upright:n};let r=this.#e.stage.room*tW/nW;return{lying:{...t,span:Math.min(t.span,r)},upright:{...n,span:Math.min(n.span,r)}}}#p(e){let{number:t,was:n}=this.#t;return n===void 0||cU({number:t,run:n})!==void 0?void 0:pU(fU({number:t,run:n},e))}#m(e){let{movement:t}=this.#e,n=this.#r.get(this.#a);if(n===void 0)return;let r=Math.min(1,n.share+e/SU),i=fU(this.#t,this.#a);if(t.fullAmplitude=i.swing(r*120),t.beatError=i.offbeat/iN.beat,this.#r.set(this.#a,{...n,share:r}),r<1)return;n.share<1&&this.#S(),this.#c+=e;let a=wV[wV.indexOf(this.#a)+1];this.#s&&a!==void 0&&this.#c>wU&&this.#d(a)}#h(){for(let e of wV){let t=this.#r.get(e)??TU,n=this.#e.overlay.element(`paper:${e}`);if(!(n instanceof HTMLCanvasElement))continue;let{clientWidth:r}=n,i=this.#i.get(e);(i?.canvas!==n||i.width!==r||i.share!==t.share)&&(bU(n,t),this.#i.set(e,{canvas:n,width:r,share:t.share}))}}get#g(){return this.#a===`down`?`bridges`:`dial`}get#_(){return+(this.#a===`down`)}#v(e){let t=this.#_;if(this.#l!==t){let n=e/CU;this.#l=t>this.#l?Math.min(1,this.#l+n):Math.max(0,this.#l-n),this.#e.tilt(N(this.#l)),this.#l===t&&this.#S()}this.#l===0&&this.#e.rests(this.#a===`hung`?`hook`:`mat`)}#y(){let{watch:e,stage:t,overlay:n}=this.#e;for(let{id:r}of this.#t.suspects){let{on:i,at:a}=xU[r],{quaternion:o,position:s}=e.objectOf(i);n.put(`suspect:${r}`,t.spotOf(this.#e.toTable(new W(...a).applyQuaternion(o).add(s))))}}#b(e){let t=this.#o===void 0?[]:xU[this.#o].lights;this.#e.watch.show(t,{glow:e})}get#x(){return this.#u<CU||this.#l!==this.#_?[]:uU(this.#t).filter(e=>xU[e].side===this.#g)}#S(){let e={};for(let[t,{share:n}]of this.#r)n===1&&(e[t]=mU(fU(this.#t,t)));let t=this.#n!==void 0;this.#e.show({listening:{position:this.#a,figures:e,hasStopped:t,inSight:this.#x,chosen:this.#o}})}},iW=4320,[aW,oW]=[1.1,2.4];function sW(e,t){let n=(t-e)/10;return n-iW*Math.round(n/iW)}var cW=class{#e;#t;#n=dO()?aW+oW:0;constructor(e,t){this.#e=e,this.#t=sW(e.movement.time,t),this.tick(0)}tick(e){this.#n+=e;let t=N(Math.min(1,Math.max(0,this.#n-aW)/oW));this.#e.movement.setHands(this.#t*(1-t))}leave(){this.#e.movement.setHands(0)}},lW=.4,uW={slowest:.15,all:2.8},dW={lasts:.4,height:15},fW={after:.16,pull:260},pW=1,mW={lasts:.5,height:20,lands:.7},hW={after:.25,lasts:.9,shows:.6},gW=.9,_W={from:.12,lasts:.45,away:75},vW=.2,yW=(e,t,n)=>N(H.clamp((e-t)/n,0,1));function bW(e){let t=new Map;for(let n of c)e.has(n)||TM.some(e=>e===n)||t.set(u(n).step,[...t.get(u(n).step)??[],n]);return[...t].toSorted(([e],[t])=>t-e).map(([,e])=>e)}var xW=([e])=>e!==void 0&&(d(u(e).step).path?.[0]?.[2]??0)>0;function SW(e,t){let{offset:n,turn:r}=rN(e,dW.height*yW(t,0,dW.lasts)),i=fW.pull/2*Math.max(0,t-fW.after)**2;return{offset:[n[0],n[1]-i,n[2]],turn:r}}var CW=({offset:[e,t,n],turn:r},i,a)=>({offset:[H.lerp(e,i.offset[0],a),H.lerp(t,i.offset[1],a),H.lerp(n,i.offset[2],a)],turn:H.lerp(r,i.turn,a)}),wW=class{turnsAt;unwinds;ends;#e;#t;#n;#r;#i;#a;#o;#s;constructor(e,t,n){this.#e=e,this.#t=n,this.#n=fN(e.run);let r=fN(t),i=TM.every(e=>r.has(e));this.#s={leaves:!i||!r.has(`carrure`),returns:i},this.#a={whole:mN(e.run),left:mN(t)};let a=bW(r),o=Math.min(n.pace.slowest,n.pace.all/a.length),s=a.findLastIndex(xW)+1,c=lW+s*o+hW.after,l=c+hW.shows,u=pN(t)!==pN(e.run);this.turnsAt=u?c:void 0,this.unwinds=this.#a.left<this.#a.whole?{from:l,to:l+gW}:void 0;let d=u?(this.unwinds?.to??l)-c+hW.after:0,f=a.findIndex(e=>e.includes(`balancier`)),p=e=>e>f&&f!==-1?n.pace.heart??0:0;this.#r=a.map((e,t)=>({parts:e,at:lW+t*o+(t>=s?d:0)+p(t),gone:n.isApart}));let m=this.#r.find(({parts:e})=>e.includes(`aiguille_minutes`));this.#o=m&&{at:m.at,away:sW(e.movement.time,0)},this.#i=[...r].flatMap(([e,t])=>{let n=this.#n.get(e);return n===void 0||e===`beliere`||TM.some(t=>t===e)?[]:{name:e,from:n,to:t}}),this.ends=Math.max(this.#r.at(-1)?.at??0,this.turnsAt??0)+pW}show(e){this.#c(e),this.#l(e);let{watch:t,movement:n}=this.#e;if(this.unwinds!==void 0){let{whole:t,left:r}=this.#a;n.wind(H.lerp(t,r,yW(e,this.unwinds.from,gW)))}this.#o!==void 0&&n.setHands(this.#o.away*yW(e,0,this.#o.at));let r=yW(e,this.ends-mW.lands,mW.lands);for(let{name:e,from:n,to:i}of this.#i)t.place(e,CW(n,i,r));for(let t of this.#r)this.#u(t,e-t.at)}#c(e){let{watch:t}=this.#e;this.#e.tilt(this.turnsAt===void 0?0:yW(e,this.turnsAt,hW.lasts));let n=mW.height*(1-yW(e,this.ends-mW.lands,mW.lands)),{position:r}=t.root;r.z=H.lerp(this.#t.hung,r.z+n,yW(e,0,mW.lasts))}#l(e){if(!this.#s.leaves)return;let{watch:t}=this.#e,{from:n,lasts:r,away:i}=_W,a=this.#s.returns?Math.min(e-n,this.ends-e):e-n,o=H.clamp(a/r,0,1);for(let e of TM)t.place(e,o===1?void 0:{offset:[0,i*o**2,0],turn:0});t.place(`beliere`,{offset:[0,0,0],turn:-85*yW(e,0,vW)})}#u(e,t){let{watch:n}=this.#e,{parts:r}=e;if(e.gone!==t>=0&&(e.gone=t>=0,this.#t.passed(r),t<0))for(let e of r)n.place(e,this.#n.get(e));if(!(t<0))for(let e of r){let{offset:r,turn:i}=SW(e,t);n.place(e,t>pW?void 0:{offset:r,turn:e===`beliere`?-85:i})}}},TW=.7,EW=class{#e;#t;#n;#r;constructor(e,t,n,r,i={}){this.#e=e,this.#t=r,this.#n=new wW(e,t,{hung:n,isApart:!0,pace:uW,passed:e=>this.#i(e)}),this.#r=dO()?0:this.#n.ends+TW,e.show({moment:i}),e.stage.look(nk,2*TW),this.#n.show(this.#r)}down(){this.confirm()}key(e,t){return e!==`Enter`&&e!==` `?!1:(t&&this.confirm(),!0)}confirm(){this.#r=0}tick(e){let t=this.#r;this.#r=Math.max(0,this.#r-e);let{turnsAt:n=this.#n.ends}=this.#n;t>=n&&this.#r<n&&this.#e.stage.look(ek,n),this.#n.show(this.#r),this.#r===0&&this.#t()}#i(e){let{sound:t,movement:n}=this.#e;e.includes(`fond`)||e.includes(`lunette`)?t.clack():t.flit(1-this.#r/this.#n.ends),e.includes(`balancier`)&&n.start()}},eG=46,tG=.34,nG=class{root;#e=new W;#t=new W(0,0,1);#n=new ea;#r=new W;#i=``;#a=1;wanted=!1;constructor(e){this.root=e,e.visible=!1}hold(e,{tip:t,toward:n,across:r,bore:i=1}){e!==this.#i&&(this.#r.copy(this.#a===1?t:this.#e.clone().add(this.#r)).sub(t),this.#i=e),this.wanted=!0,this.#e.copy(t),this.#t.copy(n).normalize();let a=r.clone().addScaledVector(this.#t,-r.dot(this.#t)).normalize(),o=new q().makeBasis(a,this.#t.clone().cross(a),this.#t);this.#n.setFromRotationMatrix(o),this.root.scale.set(i,i,1)}tick(e){this.#a=Math.min(1,Math.max(0,this.#a+(this.wanted?-e:e)/tG)),this.#r.multiplyScalar(Math.exp(-13*e)),this.root.visible=this.#a<1,this.root.position.copy(this.#e).add(this.#r),this.root.position.addScaledVector(this.#t,eG*this.#a**2),this.root.quaternion.slerp(this.#n,this.#r.lengthSq()<.01?1:1-Math.exp(-13*e)),this.wanted=!1}},rG=class{root=new Co;tweezers=new bI;#e={screwdriver:new nG(gI()),oiler:new nG(_I()),spindle:new nG(vI()),tweezers:new nG(this.tweezers)};constructor(){this.root.add(...Object.values(this.#e).map(({root:e})=>e))}hold(e,t,n){this.#e[e].hold(t,n)}tick(e){this.tweezers.tick(e);for(let t of Object.values(this.#e))t.tick(e)}},iG=e=>Math.abs(v.get(e)?.ratio??1),aG=iG(`roue_echappement`),oG=24/aG,sG=360/iG(`aiguille_seconde`),cG=4320,lG=class{#e;#t=0;#n;#r=0;#i=0;fork;#a=!1;constructor(e){this.#e=e}turn(e){this.#t+=e}settle(){this.#t=Math.round(this.#t/oG)*oG}beat(){this.#i++}set drivesHands(e){this.#n=e?this.mechanism.train:void 0}set tellsTime(e){if(e===this.#a)return;let{display:t}=this.mechanism;this.#a=e,e?this.#e.setTime(10*H.euclideanModulo(t,cG)):this.#n=this.mechanism.train+this.#r-t}setHands(e){this.#r=e}startMinute(){let e=this.#t;this.#t-=this.mechanism.train%sG,this.settle(),this.#n!==void 0&&(this.#n+=this.#t-e)}get mechanism(){let{mechanism:e}=this.#e;if(this.#a)return e;let{fork:t=e.fork}=this,n=this.fork===void 0?this.#i/2*oG:E(this.#i,this.fork)/aG,r=e.train+this.#t+n;return{...D(),...e,fork:t,train:r,display:r-(this.#n??r)+this.#r}}},uG=[[-44,0],[12,.8],[60,.93],[900,.93]],dG=80,fG=class{mesh;#e=new fc(new Float32Array(uG.length*6),3);constructor(){let{r:e,g:t,b:n}=new J(ej),r=new nl;r.setAttribute(`position`,this.#e),r.setAttribute(`color`,new fc(new Float32Array(uG.flatMap(([,r])=>[e,t,n,r,e,t,n,r])),4)),r.setIndex(uG.slice(1).flatMap((e,t)=>[2*t,2*t+2,2*t+1,2*t+1,2*t+2,2*t+3]));let i=new su({vertexColors:!0,transparent:!0,depthWrite:!1,toneMapped:!1});this.mesh=new Y(r,i),this.mesh.frustumCulled=!1}tick(e,t,n){let r=e.topOf(`tray`);if(this.mesh.visible=r!==void 0,r!==void 0){for(let[e,[i]]of uG.entries())for(let[a,o]of[-80,innerWidth+dG].entries()){let s=t.pointAt({x:o,y:r+i},n);this.#e.setXYZ(2*e+a,s.x,s.y,s.z)}this.#e.needsUpdate=!0}}},pG=4,mG=2.4,[hG,gG]=[15,11],_G={part:11,movement:4},vG=new W(0,0,1),yG=new W(0,1,0);function bG(e,t){return e.receives?[...fN(t).keys()].filter(t=>!e.parts.includes(t)):e.parts}var xG=class{at=new W;lean=new ea;scale=1;held=!1;shown=!1;step;gesture;bundle;constructor(e,t,n){this.step=e,this.gesture=t,this.bundle=n}draw(e){this.bundle.hold({at:e.toWatch(this.at.clone()),lean:e.leanOfWatch(this.lean),scale:this.scale,without:this.gesture.receives?void 0:e.train.mechanism})}},SG=class{#e;shade=new fG;#t=[];#n=0;constructor(e){this.#e=e}fill(e){let t=nD(e),n=rD(e),r=t=>!wE(e,t.id)&&(t.receives!==!0||n.includes(t)),i=eD(e).filter(e=>e.stage===t?.stage).flatMap(e=>e.gestures.map(t=>({step:e,gesture:t}))).flatMap(({step:e,gesture:t})=>t.kind===`place`&&r(t)?{step:e,gesture:t}:[]).slice(0,pG);this.#t=i.map(({step:t,gesture:n})=>this.find(n.id)??new xG(t,n,new Sj(this.#e,bG(n,e))));let[a]=n;return this.#t.map(({gesture:e})=>({id:e.id,label:e.label,advised:e===a}))}find(e){return this.#t.find(t=>t.gesture.id===e)}tick(e,t){this.#n+=t,this.shade.tick(e.overlay,e.stage,gG);let[n]=rD(e.run);for(let r of this.#t){if(r.held)continue;let{id:i,receives:a=!1}=r.gesture,o=`slot:${i}`,s=e.overlay.middleOf(o);if(s===void 0||s.y>innerHeight+90){a||r.bundle.rest(()=>void 0);continue}a&&!r.shown&&r.at.copy(e.toTable(r.bundle.center.clone()));let c=e.stage.pointAt(s,hG),l=Math.max(...r.bundle.box.getSize(new W).toArray()),u=.92*e.overlay.sizeOf(o)/(l*e.stage.scaleAt(c));c.addScaledVector(r.bundle.toMiddle,-Math.min(mG,u));let d=r.shown||a?1-Math.exp(-_G[a?`movement`:`part`]*t):1;r.shown=!0,r.at.lerp(c,d),r.scale=H.lerp(r.scale,Math.min(mG,u),d);let f=r.gesture===n?.16*Math.sin(this.#n*1.9):0,p=new ea().setFromUnitVectors(vG,e.stage.towardLight(r.at,e.watch));r.lean.slerp(p.multiply(new ea().setFromAxisAngle(yG,f)),d),r.draw(e)}}},CG=1,wG={slowest:.34,all:7.5,heart:.5},TG={...uW,slowest:.3},EG={whole:{title:`À vous.`,line:`Voici la platine, le plancher de la montre. Tout le reste attend sur votre plateau.`},casing:{title:`À vous.`,line:`Un mouvement réglé, qui bat déjà. Il reste à l’habiller.`}},eK={title:`Encore une fois.`,line:`Refaites ce geste : le reste reprendra sa place tout seul.`},tK=3.5,nK=new Map(lw.flatMap(({stage:e,gestures:t})=>t.flatMap(vw).map(t=>[t,_w(e).title]))),rK=class{#e;#t;#n;#r;#i;#a=0;#o;constructor(e,t,{recalled:n,introduces:r=!1,isSilent:i=!1},a){this.#e=e,this.#t=a;let o=t.aside!==void 0;this.#n=!o&&n===void 0,this.#r=this.#n&&r?EG[t.course]:void 0;let s=this.#n?wG:TG;this.#i=new wW(e,t,{hung:e.watch.root.position.z,isApart:!1,pace:o?uW:s,passed:e=>this.#c(e)});let{turnsAt:c,ends:l}=this.#i,u=o&&!i&&l>tK?eK:n;e.show({moment:{...u,passes:!0}}),e.sound.snap(),e.stage.look(c===void 0?wO:nk,c??l),dO()&&this.#s()}down(){this.confirm()}key(e,t){return e!==`Enter`&&e!==` `?!1:(t&&this.confirm(),!0)}leave(){this.#e.movement.setHands(0)}confirm(){this.#o===void 0?this.#s():this.#o>CG&&this.#t()}tick(e){if(this.#o!==void 0){let t=this.#o;this.#o+=e,t<=CG&&this.#o>CG&&this.#e.show({confirm:`Au travail`});return}let{stage:t,movement:n,sound:r}=this.#e,i=this.#a;this.#a+=e;let{turnsAt:a,unwinds:o,ends:s}=this.#i,c=e=>i<e&&this.#a>=e;a!==void 0&&c(a)&&t.look(wO,s-a),o!==void 0&&c(o.from)&&(n.stop(),r.slip()),this.#i.show(this.#a),this.#a>=s&&this.#l()}#s(){this.#a=Math.max(this.#a,this.#i.ends),this.#e.stage.look(wO,.4)}#c(e){this.#e.sound.flit(Math.random());let[t]=e.flatMap(e=>nK.get(e)??[]);this.#n&&t!==void 0&&this.#e.show({moment:{title:t,passes:!0}}),e.includes(`balancier`)&&this.#e.movement.halt()}#l(){let{sound:e,stage:t}=this.#e;this.#o=0,e.seat(36),t.sink(.5),this.#r===void 0?this.#t():this.#e.show({moment:this.#r})}},iK={ring:{bridges:0,dial:2},mat:{bridges:rj+3.9,dial:rj+4.9},hook:{bridges:8,dial:8}},aK={lying:21,hanging:12},oK={ring:1,mat:.35,hook:.5},sK={angle:2.6,pace:2.2,calm:.9},cK=e=>e===`bridges`?Math.PI:0,lK=class{stage;movement=new ae;train=new lG(this.movement);tray;toolbox=new rG;beating={pace:1,loudness:1};watch;overlay;sound;#e;#t=new pj;#n;#r;#i=new Set;#a=matchMedia(`(pointer: coarse)`).matches;#o;#s=new Set;#c=xE(0,`whole`);#l=window.watchRequest.detail;#u=60;#d;#f=0;constructor(e,t,n,r,i){this.watch=t,this.overlay=n,this.sound=r,this.#e=i,this.stage=new nj(e,wO,e=>i.refused(e)),this.tray=new SG(t),this.#n=new bj(n),this.#r=new sA(n,this.stage),this.stage.table.add(this.#t.root,t.root,this.toolbox.root,this.tray.shade.mesh),this.movement.onBeat=e=>{let t=this.movement.fullAmplitude/280,{support:n}=this.#t;r.beat(e,oK[n]*this.beating.loudness*t,n===`hook`)},this.#y()}get run(){return this.#c}get marks(){return this.#e.settings().marks}open(e){this.movement.halt(),this.movement.wind(mN(e)),this.train.drivesHands=wE(e,`chasser_aiguille_minutes`),this.#c=e,this.#t.support=hN(e),this.#t.settle(),this.#u=60,this.watch.root.position.z=this.#_(this.#g),this.follow(e),this.stage.look(this.#b,0)}exhibit(e=!1){this.open(SE(0,`whole`)),this.movement.setTime(oe(Intl.DateTimeFormat().resolvedOptions().timeZone)),e&&(this.#d=new cW(this,rk))}measure(e,t){this.#d=new rA(this,e,t)}listen(e){this.follow(e.run);let t=new rW(this,e);return this.#d=t,t}undo(e,t,n){this.#d?.leave?.(),this.#t.support=hN(e),this.#d=new rK(this,e,t,n)}rebuild(e,t,n,r){this.#d?.leave?.(),this.#c=t,this.#e.tray([]),this.#d=new EW(this,e,iK.hook.dial,n,r)}photograph(e,t){return this.movement.setTime(rk),this.watch.turn(this.train.mechanism),this.stage.photograph(ik,e,t)}follow(e){this.#d?.leave?.(),this.#d=void 0,this.#c=e,this.#f=0,hN(e)===`hook`&&this.#t.support!==`hook`&&(this.#u=0),this.#t.support=hN(e),this.train.tellsTime=lD(e),this.train.fork=wE(e,`armer`)&&!wE(e,`descendre_balancier`)?5:void 0,this.movement.fullAmplitude=rE(e).swing,(wE(e,`descendre_balancier`)||e.course===`casing`)&&this.movement.start(),wE(e,`chasser_aiguille_minutes`)||(this.train.drivesHands=!1),this.#y();let t=this.tray.fill(e),n=fN(e);for(let e of c)this.watch.objectOf(e).scale.setScalar(1),this.watch.place(e,n.get(e));let[r]=rD(e);this.#e.tray(r?.kind===`place`?t:[]),this.#e.show({}),r===void 0||(this.#d=CV(this,r),this.#n.rest(!this.#s.has(r.kind)),this.#s.add(r.kind)),this.stage.look(this.#b)}tick(e){this.movement.advance(e*this.beating.pace),this.watch.turn(this.train.mechanism),this.#t.tick(e);let{position:t}=this.watch.root;this.#f===0&&(t.z=H.damp(t.z,this.#_(this.#g),6,e)),this.#v(e),this.stage.tick(e),this.watch.root.updateMatrixWorld(),this.tray.tick(this,e),this.#d?.tick?.(e),this.toolbox.tick(e),this.#r.tick(),this.#h(e),this.#n.tick(e,this.#d?.guide?.(this.#a)??[]),this.#p(),this.stage.render()}down(e,t){this.sound.wake(),this.#a=e.finger,this.#o=e,this.#n.rest(),this.#d?.down?.(e,t)}move(e){this.#o=e,this.#d?.move?.(e)}up(e){this.#n.rest(),this.#d?.up?.(e)}cancel(){this.#n.rest(),this.#d?.cancel?this.#d.cancel():this.#o!==void 0&&this.#d?.up?.(this.#o)}key(e,t){return this.sound.wake(),this.#n.rest(),this.#d?.key?.(e,t)??!1}slide(e){this.#d?.slide?.(e)}confirm(){this.sound.wake(),this.#d?.confirm?.()}decline(){this.sound.wake(),this.#d?.decline?.()}show(e){this.#e.show(e)}say(e){this.#e.say(e)}whisper(e){this.#e.whisper(e)}praise(e,t,n){this.#r.say(e,t,n),this.whisper(e)}fade(e){this.#i.add(e)}made(e){let t=gw(e.gesture);t.kind===`press`&&t.part===`aiguille_minutes`&&(this.train.drivesHands=!0),t.kind===`place`&&t.parts.includes(`aiguille_seconde`)&&this.train.startMinute(),this.#e.made({...e,isByEye:!this.marks})}dropped(e){this.#e.dropped(e)}takeOff(){this.#e.takeOff()}toWatch(e){return this.watch.root.updateMatrix(),e.applyMatrix4(this.watch.root.matrix.clone().invert())}toTable(e){return this.watch.root.updateMatrix(),e.applyMatrix4(this.watch.root.matrix)}wayToWatch(e){return e.applyQuaternion(this.watch.root.quaternion.clone().invert())}wayToTable(e){return e.applyQuaternion(this.watch.root.quaternion)}leanOfWatch(e){let{quaternion:t}=this.watch.root;return t.clone().invert().multiply(e).multiply(t)}tilt(e){this.#f=e;let t=this.#g===`bridges`?`dial`:`bridges`,n=Math.abs(e);this.watch.root.rotation.y=cK(this.#g)+e*Math.PI;let r=aK[this.#t.support===`hook`?`hanging`:`lying`];this.watch.root.position.z=H.lerp(this.#_(this.#g),this.#_(t),n)+r*Math.sin(n*Math.PI)}rests(e){e===`hook`&&this.#t.support!==`hook`&&(this.#u=0),this.#t.support=e}lean({x:e,y:t}){let{rotation:n}=this.watch.root;[n.x,n.y]=[-t,cK(this.#g)+e]}dispose(){this.#d?.leave?.(),this.stage.dispose()}#p(){let{quality:e}=this.#e.settings();e!==this.stage.quality&&(this.stage.quality=e,this.#m(e===`full`?`desktop`:window.watchRequest.detail))}async#m(e){if(e===this.#l)return;this.#l=e;let t=await lS({detail:e});e===this.#l&&this.watch.setModel(t)}#h(e){for(let t of this.#i)t.material.opacity=H.damp(t.material.opacity,0,2.2,e),t.material.opacity>.02||(t.removeFromParent(),t.geometry.dispose(),t.material.dispose(),this.#i.delete(t))}get#g(){return pN(this.#c)}#_(e){return iK[this.#t.support][e]}#v(e){let{rotation:t,position:n}=this.watch.root;this.#u+=e;let r=this.#t.support===`hook`,{angle:i,pace:a,calm:o}=sK,s=r?i*Math.exp(-this.#u/o)*Math.sin(this.#u*a*2*Math.PI):0;t.z=H.degToRad(s);let{x:c,y:l}=new W(0,oj.y,0).applyEuler(t);[n.x,n.y]=[-c,oj.y-l],this.#t.reach=n.z}#y(){this.lean(new W),this.watch.root.updateMatrix()}get#b(){let[e]=rD(this.#c);if(e===void 0)return tk;let{x:t,y:n,z:r}=this.#d?.point??new W;return hk(e,[t,n,r],this.#d?.size)}},uK=class{#e=new Map;#t=new Map;attach=(e,t)=>{if(t===null){this.#e.delete(e);return}this.#e.set(e,t);let n=this.#t.get(e);n!==void 0&&dK(t,n)};element(e){return this.#e.get(e)}put(e,t){this.#t.set(e,t);let n=this.#e.get(e);n!==void 0&&dK(n,t)}middleOf(e){let t=this.#e.get(e)?.getBoundingClientRect();return t&&{x:t.x+t.width/2,y:t.y+t.height/2}}topOf(e){return this.#e.get(e)?.getBoundingClientRect().top}sizeOf(e){let{width:t=0,height:n=0}=this.#e.get(e)?.getBoundingClientRect()??{};return Math.min(t,n)}};function dK(e,{x:t,y:n}){e.style.translate=`${t.toFixed(1)}px ${n.toFixed(1)}px`}var fK={width:1080,height:640},pK=1350,mK=64,hK={height:48,zoom:2.4},gK=`"Imbue Variable", Didot, serif`,_K=`"Instrument Sans Variable", sans-serif`,vK=`#efe9db`,yK=`#1b211e`,bK=`#5b5f58`,xK=`#1a2a6b`,SK=`#7d5a1c`,CK=`rgb(27 33 30 / 0.22)`,wK=`rgb(26 42 107 / 0.13)`,TK={whole:`Montée`,casing:`Posage et emboîtage`},EK=({course:e,isByEye:t=!1})=>`${TK[e]}${t?` sans guide`:``} par`,eq=new Intl.NumberFormat(`fr-FR`,{minimumFractionDigits:1,maximumFractionDigits:1});function tq({swing:e,offbeat:t}){let n=[`Amplitude`,`${Math.round(e)}°`];return t===void 0?[n]:[n,[`Repère`,`${eq.format(t)} ms`]]}function nq(e,t,n,r,{font:i,ink:a,align:o=`left`}){return e.font=i,e.fillStyle=a,e.textAlign=o,e.fillText(t,n,r),e.measureText(t).width}function rq(e,t){e.fillStyle=CK,e.fillRect(mK,t,fK.width-128,2)}async function iq(e,t,n){let r=document.createElement(`canvas`);[r.width,r.height]=[fK.width,pK];let i=r.getContext(`2d`);if(i===null)throw Error(`No 2D canvas`);await Promise.all([document.fonts.load(`330 90px ${gK}`),document.fonts.load(`400 36px ${_K}`)]);let{width:a}=fK,o=a-mK;i.fillStyle=vK,i.fillRect(0,0,a,pK),i.drawImage(t,0,0),nq(i,`Bulletin`,mK,134,{font:`330 112px ${gK}`,ink:vK}),nq(i,`de marche`,mK,236,{font:`330 112px ${gK}`,ink:vK}),nq(i,`Montre n° ${e.serial}`,mK,306,{font:`400 36px ${_K}`,ink:vK}),i.save(),i.translate(0,fK.height),i.scale(hK.zoom,hK.zoom),i.fillStyle=wK;for(let e=12;e<hK.height;e+=12)i.fillRect(0,e,a,.6);SO(i,a/hK.zoom,hK.height,{rate:e.rate,offbeat:e.offbeat??0,swing:Math.min(280,e.swing)}),i.restore(),rq(i,fK.height+hK.height*hK.zoom),nq(i,`par jour`,mK+nq(i,gD(e.rate),56,962,{font:`330 250px ${gK}`,ink:yK})+18,962,{font:`330 84px ${gK}`,ink:yK}),nq(i,sE(e),mK,1052,{font:`400 66px ${gK}`,ink:SK}),rq(i,1086);let s=mK;for(let[t,n]of tq(e))s+=nq(i,t,s,1144,{font:`400 34px ${_K}`,ink:bK})+14,s+=nq(i,n,s,1144,{font:`550 34px ${_K}`,ink:yK})+56;return rq(i,1174),e.maker!==``&&(nq(i,EK(e),mK,1226,{font:`400 34px ${_K}`,ink:bK}),nq(i,e.maker,mK,1306,{font:`330 92px ${gK}`,ink:xK})),nq(i,wD(e.day),o,1226,{font:`400 34px ${_K}`,ink:bK,align:`right`}),nq(i,n,o,1306,{font:`400 30px ${_K}`,ink:bK,align:`right`}),new Promise((e,t)=>{r.toBlob(n=>n===null?t(Error(`The bulletin could not be drawn`)):e(n),`image/jpeg`,.9)})}var aq={whole:`entiere`,casing:`posage`};function oq({maker:e,course:t,rate:n,swing:r,spent:i,pace:a,isByEye:o=!1}){let s=a?.map(e=>Math.round(e))??[];return`#${new URLSearchParams({defi:e,montre:aq[t],marche:n.toFixed(1),elan:r.toFixed(0),...o&&{guides:`non`},...i!==void 0&&{temps:i.toFixed(1)},...lE({rate:n})===0&&s.length>0&&{passages:s.map((e,t)=>e-(s[t-1]??0)).join(`.`)}})}`}function sq(e){let t=new URLSearchParams(e.slice(1)),n=e=>{let n=t.get(e)??``;return/^-?\d{1,5}(?:\.\d)?$/u.test(n)?Number(n):void 0},r=t.get(`defi`)?.trim()??``,i=[`whole`,`casing`].find(e=>aq[e]===t.get(`montre`)),[a,o,s]=[n(`marche`),n(`elan`),n(`temps`)];if(i===void 0||a===void 0||o===void 0||r.length>24)return;let c=t.get(`passages`)?.split(`.`).map(Number)??[];return{link:e,maker:r,course:i,rate:a,swing:o,spent:s,pace:c.length===pw(i).length&&c.every(e=>e>=0)?c.map((e,t)=>c.slice(0,t+1).reduce((e,t)=>e+t,0)):void 0,isByEye:t.get(`guides`)===`non`}}var cq=({course:e,isByEye:t=!1})=>({course:e,isByEye:t}),lq={run:void 0,shelf:[],entries:[]},uq=({spent:e=2**53-1})=>e;function dq(e,t){return[Number(iE(t))-Number(iE(e)),lE(e)-lE(t),uq(e)-uq(t)].find(e=>e!==0)??0}function fq({shelf:e,entries:t}){return Math.max(0,...[...e,...t].map(({serial:e})=>e))+1}function pq(e){let{run:t,shelf:n}=e;return{...e,run:void 0,shelf:t===void 0||uD(t)===0?n:[t,...n]}}function mq(e,t){let n=pq(e);return{...n,run:xE(fq(n),t)}}function hq(e,t){let n=e.shelf.find(e=>e.serial===t);if(n===void 0)return e;let{shelf:r,...i}=pq(e);return{...i,run:n,shelf:r.filter(e=>e!==n)}}function gq(e,t,n){let{run:r}=e;if(r===void 0||!lD(r))return e;let{serial:i,course:a,spent:o,pace:s}=r,c=rE(r),{rate:l,swing:u,offbeat:d}=c,f={serial:i,course:a,rate:l,swing:u,offbeat:d,spent:o,pace:s,slip:lO(c),isByEye:CE(r),day:n,maker:t};return{...e,run:void 0,entries:[...e.entries,f]}}function _q({entries:e},t){return e.filter(e=>e.course===t.course&&cq(e).isByEye===t.isByEye).toSorted(dq)[0]}function vq(e,t){return e.rival?.link===t.link?e:{...e,rival:{...t,since:fq(pq(e))}}}var yq=({course:e,serial:t},n)=>e===n.course&&t>=n.since;function bq({rival:e,entries:t},n){if(e!==void 0&&yq(n,e))return t.some(t=>t.serial<n.serial&&yq(t,e)&&dq(t,e)<0)?void 0:e}function xq(e){let{rival:t,run:n}=e;if(!(t===void 0||n!==void 0&&yq(n,t)))return bq(e,{course:t.course,serial:1/0})}function Sq(e,{serial:t}){let{entries:n}=e;return t===n.find((t,n)=>(n>0||uE(t))&&bq(e,t)===void 0)?.serial&&!n.some(({isByEye:e=!1})=>e)}var Cq=({entries:e},t)=>e.some(({course:e})=>pw(e).includes(t)),wq=e=>`beats`in e&&`over the balance`||`receives`in e&&`the whole movement`||e.kind;function Tq({run:e,entries:t},n,r){if(n===void 0)return!1;let i=e=>wq(e)===wq(n),a=e=>pw(e).some(({gestures:e})=>e.some(i)),o=({isByEye:e=!1})=>r||e;return e?.deeds.some(e=>o(e)&&i(gw(e.gesture)))===!0||t.some(e=>o(e)&&a(e.course))}function Eq({run:e,entries:t}){if(e===void 0)return;let n=t.findLast(({course:t})=>t===e.course);if(n===void 0)return;let{maker:r,rate:i,spent:a,slip:o}=n,s=o===void 0&&a!==void 0?`, en ${yD(a)}`:``,c=o===void 0?``:` Ce qui pesait le plus : ${o}.`;return{title:`Montre n° ${e.serial}.`,line:`La dernière${r===``?``:`, signée ${r}`} : ${gD(i)} par jour${s}.${c}`}}var eJ=`rouanet/etabli/1`,tJ=(e,t,n)=>typeof e==`object`&&!!e&&n(Object.getOwnPropertyDescriptor(e,t)?.value),nJ=e=>typeof e==`number`&&Number.isFinite(e),rJ=e=>typeof e==`string`,iJ=e=>e===void 0||nJ(e),aJ=e=>e===void 0||rJ(e),oJ=e=>e===void 0||typeof e==`boolean`,sJ=e=>e===void 0||Array.isArray(e)&&e.every(nJ),cJ=e=>e===`whole`||e===`casing`,lJ=new Set(lw.flatMap(e=>e.gestures).map(e=>e.id)),uJ=e=>rJ(e)&&lJ.has(e),dJ=e=>tJ(e,`gesture`,uJ)&&tJ(e,`isByEye`,oJ)&&[`measure`,`tries`,`aim`,`offbeat`,`rate`,`missed`].every(t=>tJ(e,t,iJ)),fJ=e=>tJ(e,`gesture`,uJ),pJ=[[`axes_rouage`,`essai_rouage`],[`carre_rochet`,`vis_rochet`],[`rouage_file`,`ancre`],[`tic_tac`,`balancier`],[`viser_aiguille_heures`,`chasser_aiguille_heures`],[`viser_aiguille_minutes`,`chasser_aiguille_minutes`],[`verifier_jeux`,`sortir_tige`],[`fermer_lunette`,`retourner_boite`],[`fermer_fond`,`controle`]];function mJ(e){let t=new Set(e.deeds.map(({gesture:e})=>e)),n=pJ.filter(([e,n])=>t.has(n)&&!t.has(e));return{...e,deeds:[...e.deeds,...n.map(([e])=>({gesture:e}))]}}var hJ=e=>tJ(e,`deeds`,e=>Array.isArray(e)&&e.every(dJ))&&tJ(e,`drops`,e=>Array.isArray(e)&&e.every(fJ)),gJ=e=>hJ(e)&&tJ(e,`serial`,nJ)&&tJ(e,`course`,cJ)&&tJ(e,`aside`,e=>e===void 0||hJ(e))&&tJ(e,`before`,iJ)&&tJ(e,`left`,iJ)&&tJ(e,`spent`,iJ)&&tJ(e,`pace`,sJ),_J=e=>[`serial`,`rate`,`swing`].every(t=>tJ(e,t,nJ))&&[`day`,`maker`].every(t=>tJ(e,t,rJ))&&tJ(e,`offbeat`,iJ)&&tJ(e,`spent`,iJ)&&tJ(e,`pace`,sJ)&&tJ(e,`slip`,aJ)&&tJ(e,`isByEye`,oJ)&&tJ(e,`course`,cJ),vJ=e=>tJ(e,`link`,rJ)&&tJ(e,`since`,nJ);function yJ(e){if(!vJ(e))return;let t=sq(e.link);return t&&{...t,since:e.since}}function bJ(e){if(e===null)return lq;let t;try{t=JSON.parse(e)}catch{return lq}if(typeof t!=`object`||!t)return lq;let{run:n,shelf:r,entries:i,rival:a}=t;return{run:gJ(n)?mJ(n):void 0,shelf:Array.isArray(r)?r.filter(gJ).map(mJ):[],entries:Array.isArray(i)?i.filter(_J):[],rival:yJ(a)}}function xJ(e){try{return bJ(e?.getItem(`rouanet/etabli/1`)??null)}catch{return lq}}function SJ(e,t){try{e?.setItem(eJ,JSON.stringify(t))}catch{}}var CJ=e=>`canShare`in navigator&&navigator.canShare({files:[e]}),wJ=e=>CJ(e)?`send`:`keep`;async function TJ(e){try{return await navigator.share(e),!1}catch(e){return!(e instanceof DOMException&&e.name===`AbortError`)}}async function EJ(e){(!CJ(e)||await TJ({files:[e]}))&&function(e){let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=e.name,t.click(),URL.revokeObjectURL(t.href)}(e)}async function eY(e,t){return`share`in navigator&&!await TJ({text:e,url:t})?!1:(await navigator.clipboard.writeText(t),!0)}var tY=`rouanet/decottage`,nY={next:1,isMissed:!1,row:0,longest:0};function rY(e){let[t=1,n=0,r=0,i=0]=(e?.getItem(tY)??``).split(`/`).map(Number);return[t,n,r,i].every(e=>Number.isSafeInteger(e)&&e>=0)&&t>0?{next:t,isMissed:i>0,row:n,longest:r}:nY}function iY(e,{next:t,isMissed:n,row:r,longest:i}){e?.setItem(tY,[t,r,i,+!!n].join(`/`))}function aY({next:e,isMissed:t,row:n,longest:r},i){let a=i&&!t?n+1:0;return{next:e+1,isMissed:!1,row:a,longest:Math.max(r,a)}}var oY=2*Math.PI;function sY(e){let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f|0)/0x80000000}function cY(e,t,n){return new Float32Array(Math.ceil(t*e)).map((t,r)=>n(r/e,r))}function lY(e,t,n,r){let i=oY*(Math.sqrt(n*r)/t),a=Math.sin(i)*Math.sinh(Math.LN2/2*Math.log2(r/n)*(i/Math.sin(i))),[o,s,c,l]=[a,-2*Math.cos(i),1-a,1+a],[u,d,f,p]=[0,0,0,0];return e.map(e=>{let t=(o*e-o*d-s*f-c*p)/l;return[d,u,p,f]=[u,e,f,t],t})}function uY(...e){let[t]=e.toSorted((e,t)=>t.length-e.length);return(t??new Float32Array).map((t,n)=>e.reduce((e,t)=>e+(t[n]??0),0))}function dY(e,{seconds:t,decay:n,between:[r,i],gain:a,seed:o}){let s=sY(o);return lY(cY(e,t,e=>a*s()*1.7*Math.exp(-e/n)),e,r,i)}function fY(e,t,n){return cY(e,t,e=>Math.min(1,e/3e-4)*n.reduce((t,[n,r,i],a)=>t+i*Math.sin(oY*n*e+a*2.1)*Math.exp(-e/r),0))}var pY=(e,t,n,r)=>uY(dY(e,t),fY(e,n,r));function mY(e,t,n){let r=new Float32Array(e.length+Math.round(n*t));return r.set(e,Math.round(n*t)),r}var hY=(e,t)=>e.map(e=>e*t);function gY(e,t){let n=t?1:.93;return uY(...[[0,.28],[.0042,.42],[.0098,1]].map(([t,r],i)=>mY(hY(pY(e,{seconds:.05,decay:.0016,between:[2200,9500],gain:.9,seed:11+i},.05,[[2650*n,.0085,.34],[4180*n,.006,.3],[6350*n,.004,.2],[8900*n,.0025,.1]]),r),e,t)))}function _Y(e,t){let n=1.35-.35*t;return uY(cY(e,.3,e=>Math.sin(oY*(150+60*Math.exp(-e/.01))*n*e)*Math.exp(-e/.035)*.6*t),pY(e,{seconds:.05,decay:.003,between:[900,5200],gain:.5,seed:5},.3,[[560*n,.03,.34*t],[820*n,.024,.2*t],[1240*n,.045,.09],[2310*n,.06,.1],[3870*n,.035,.06],[5600*n,.018,.03]]))}var vY={ratchet:{hit:{seconds:.04,decay:.0022,between:[1500,7e3],gain:1,seed:23},seconds:.08,modes:[[1980,.012,.4],[3320,.01,.3],[5150,.006,.15]]},tweezers:{hit:{seconds:.03,decay:.0012,between:[3e3,9e3],gain:.5,seed:31},seconds:.12,modes:[[3350,.028,.12],[5230,.02,.1],[7900,.012,.05]]}};function yY(e,t){let{hit:n,seconds:r,modes:i}=vY[t];return pY(e,n,r,i)}function bY(e,t){let n=sY(t),r=cY(e,1.3,e=>n()*Math.exp(-e/.26)),i=0,a=r.map(e=>i+=(e-i)*.42);return hY(a,1/Math.sqrt(a.reduce((e,t)=>e+t*t,0)))}var xY={tic:e=>gY(e,!0),tac:e=>gY(e,!1),light:e=>_Y(e,.15),heavy:e=>_Y(e,1),ratchet:e=>yY(e,`ratchet`),tweezers:e=>yY(e,`tweezers`),clatter:function(e){let t=pY(e,{seconds:.05,decay:.003,between:[1400,8e3],gain:.9,seed:41},.35,[[1730,.09,.2],[2890,.08,.22],[4720,.05,.14],[7100,.03,.08]]);return uY(...[[0,1],[.085,.5],[.142,.27],[.178,.14]].map(([n,r])=>mY(hY(t,r),e,n)))},gong:function(e){return pY(e,{seconds:.05,decay:.002,between:[1500,9e3],gain:.25,seed:53},3.2,[[1046,1.1,.3],[2093.5,.8,.16],[2794,.5,.1],[4433,.28,.05]])},refusal:function(e){let t=pY(e,{seconds:.03,decay:.004,between:[500,1800],gain:.25,seed:19},.12,[[170,.03,.4],[540,.026,.46],[870,.02,.32]]);return uY(t,mY(hY(t,.8),e,.11))},drip:function(e){return cY(e,.09,e=>.35*Math.sin(oY*(620+5200*e)*e)*Math.exp(-e/.022)*Math.min(1,e/.004))},puff:function(e){let t=sY(53);return lY(cY(e,.32,e=>t()*Math.sin(Math.PI*Math.min(1,e/.32))**1.5),e,500,3200)},friction:function(e){let t=sY(67);return lY(cY(e,1,e=>t()*(.6+.4*Math.sin(oY*11*e))),e,1800,6e3)}},SY=1900;function CY(e){`vibrate`in navigator&&navigator.vibrate(e)}var wY=class{#e;#t;#n;#r;#i=new Map;#a=!1;get muted(){return this.#a}set muted(e){this.#a=e,this.#e!==void 0&&this.#t?.gain.setTargetAtTime(+!e,this.#e.currentTime,.02)}wake(){let e=this.#e??=this.#o();e.state!==`running`&&e.resume().catch(()=>void 0)}sleep(){this.#e?.suspend()}pick(){this.#l(`tweezers`,{gain:.25}),CY(5)}latch(){this.#l(`ratchet`,{gain:.16,pitch:1.5}),CY(8)}seat(e){let t=Math.min(1,e/24);this.#l(`light`,{gain:.5*(1-t),pitch:1.2-.2*t}),this.#l(`heavy`,{gain:.15+.4*t}),CY(12+14*t)}flit(e){this.#l(`light`,{gain:.16,pitch:1.3+.7*e})}ready(){this.#l(`tweezers`,{gain:.3,pitch:1.6}),CY(5)}glint(){this.#l(`tweezers`,{gain:.2,pitch:2.4})}drop(){this.#l(`clatter`,{gain:.4}),CY(40)}refuse(){this.#l(`refusal`,{gain:.35})}turn(e){this.#s(.05*Math.min(1,e),1)}whirr(e){this.#s(.1*e,.35+1.4*e)}seize(){this.#l(`ratchet`,{gain:.6,pitch:.5}),this.#l(`heavy`,{gain:.3,pitch:1.6}),CY(40)}tighten(e){this.#l(`heavy`,{gain:e?.4:.35,pitch:e?.8:1.5}),e&&this.#l(`ratchet`,{gain:.45,pitch:.55}),CY(e?45:16)}oil(){this.#l(`drip`,{gain:.5})}tooth(){this.#l(`ratchet`,{gain:.3,pitch:.95+.1*Math.random()}),CY(6)}slip(){this.#l(`ratchet`,{gain:.09,pitch:1.35})}snap(){this.#l(`ratchet`,{gain:.4,pitch:.7}),this.#l(`light`,{gain:.45}),CY(20)}gong(){this.#l(`gong`,{gain:.4,echo:.5})}puff(){this.#l(`puff`,{gain:.3})}give(){this.#l(`ratchet`,{gain:.1,pitch:.6+.08*Math.random()}),CY(4)}clack(){this.#l(`ratchet`,{gain:.55,pitch:.42}),this.#l(`heavy`,{gain:.42,pitch:1.2}),this.#l(`light`,{gain:.3,pitch:.75}),CY(45)}jump(e){this.#l(e%2==0?`tic`:`tac`,{gain:.2,pitch:.8,echo:.05}),CY(12)}beat(e,t,n){let r=e%2==0,i=.05+.17*t;this.#l(r?`tic`:`tac`,{gain:n?2.8*i:i,pan:r?.06:-.06,echo:.12,shut:n})}#o(){let e=new AudioContext({latencyHint:`interactive`}),t=e.createGain();t.gain.value=+!this.#a,t.connect(e.destination);let n=e.createBuffer(2,Math.ceil(1.3*e.sampleRate),e.sampleRate);for(let t of[0,1])n.copyToChannel(bY(e.sampleRate,71+t),t);let r=new ConvolverNode(e,{buffer:n,disableNormalization:!0});r.connect(t);let i=new GainNode(e,{gain:0});i.connect(t);let a=new AudioBufferSourceNode(e,{buffer:this.#c(`friction`,e),loop:!0});return a.connect(i),a.start(),[this.#t,this.#n,this.#r]=[t,r,{source:a,level:i}],e}#s(e,t){if(this.#e===void 0||this.#r===void 0)return;let{currentTime:n}=this.#e;this.#r.level.gain.setTargetAtTime(e,n,.03),this.#r.source.playbackRate.setTargetAtTime(t,n,.03)}#c(e,t){let n=this.#i.get(e);if(n===void 0){let r=xY[e](t.sampleRate);(n=t.createBuffer(1,r.length,t.sampleRate)).copyToChannel(r,0),this.#i.set(e,n)}return n}#l(e,{gain:t,pitch:n=1,echo:r=.25,pan:i=0,shut:a=!1}){let o=this.#e;if(o?.state!==`running`||this.#t===void 0||this.#n===void 0||this.#a)return;let s=new AudioBufferSourceNode(o,{buffer:this.#c(e,o),playbackRate:n}),c=new GainNode(o,{gain:t}),l=new StereoPannerNode(o,{pan:i});(a?s.connect(new BiquadFilterNode(o,{type:`lowpass`,frequency:SY})):s).connect(c).connect(l).connect(this.#t),l.connect(new GainNode(o,{gain:r})).connect(this.#n),s.start()}};function TY(){let e=performance.now();return()=>{let t=e;return((e=performance.now())-t)/1e3}}function EY(){try{return localStorage}catch{}}var eX={title:`Rien ici.`,line:`Tout est en ordre. On referme.`},tX={screen:`door`,loaded:0,failure:void 0,blind:!1,notebook:lq,tray:[],cues:{},bulletin:void 0,repair:void 0,returns:rY(void 0),line:``,whisper:``,settings:pA,byKeyboard:!1},nX=5e3,rX=1500,iX=(e,t)=>e instanceof Element?e.closest(t):null,aX=class{overlay=new uK;#e=new wY;#t=new Set;#n=EY();#r;#i;#a;#o;#s;#c=0;#l;#u=0;#d;#f;#p;#m=0;#h=0;#g=TY();constructor(){let e=hA(this.#n);this.#e.muted=!e.sound,this.#r={...tX,notebook:xJ(this.#n),settings:e,returns:rY(this.#n)},`location`in globalThis&&this.#x()}get#_(){return this.#s??=new ResizeObserver(()=>this.#I())}subscribe=e=>(this.#t.add(e),()=>this.#t.delete(e));snapshot=()=>this.#r;mount(e,t){this.#a=e;let n=new AbortController;return this.#T(t,n.signal),this.#_.observe(e),this.#L(e,t,n.signal),window.addEventListener(`hashchange`,()=>this.#x(),{signal:n.signal}),()=>{n.abort(),this.#_.disconnect(),cancelAnimationFrame(this.#c),this.#i?.dispose(),this.#i=void 0}}leaveRoom=e=>{this.#o!==void 0&&this.#_.unobserve(this.#o),this.#o=e??void 0,e!==null&&(this.#_.observe(e),this.#I())};begin(e){this.#e.wake();let t=xq(this.#r.notebook);if(t?.course===e&&t.isByEye===!0&&this.choose(`marks`,!1),this.#w(mq(this.#r.notebook,e)),this.#C({screen:`bench`,line:``}),this.#S===void 0)return;let n={recalled:Eq(this.#r.notebook),introduces:this.#r.settings.why};this.#i?.undo(this.#S,n,()=>this.#A())}resume(){this.#e.wake(),this.#A()}takeBack(e){this.#w(hq(this.#r.notebook,e)),this.resume()}openNotebook(){this.#C({screen:`notebook`})}leave(){this.#l!==void 0&&this.#C({repair:void 0,notebook:this.#l}),this.#l=void 0,this.#C({screen:`door`,line:``}),this.#i?.exhibit()}takeIn(){this.#e.wake(),this.#l??=this.#r.notebook,this.#u=performance.now(),this.#y(SH(this.#r.returns.next))}lay(e){this.#k(),this.#d?.lay(e)}turnOver(){this.#k(),this.#d?.turnOver()}suspect(e){this.#k(),this.#d?.suspect(e)}openAt(e){let{repair:t,notebook:n}=this.#r;if(t===void 0)return;let r=eU(t,e);r||this.#v({...this.#r.returns,isMissed:!0});let i=tU(t,e);this.#d=void 0,this.#C({screen:`bench`,line:``,notebook:{...n,run:i},repair:{...t,opening:e}}),this.#i?.undo(i,{isSilent:!0},()=>{r?this.#i?.follow(i):this.#i?.rebuild(i,t.run,()=>this.#y(nU(t,e)),eX)})}#v(e){iY(this.#n,e),this.#C({returns:e})}#y(e){let{returns:t}=this.#r;e.mendedIn===void 0?aU(e)&&this.#v({...t,isMissed:!0}):this.#v(aY(t,iU(e))),this.#C({screen:`repair`,repair:e,line:``,tray:[],cues:{},notebook:{...this.#r.notebook,run:e.run}}),this.#d=this.#i?.listen(e)}sign(e){let t=new Date().toLocaleDateString(`sv-SE`);this.#w(gq(this.#r.notebook,e,t));let n=this.#r.notebook.entries.at(-1);n!==void 0&&this.showBulletin(n)}showBulletin(e){this.#C({screen:`bulletin`,bulletin:void 0}),this.#b(e)}handOver(){this.#f!==void 0&&EJ(this.#f)}async challenge(e){return eY(`${gD(e.rate)} par jour. Qui fera mieux ?`,location.origin+location.pathname+oq(e))}slide(e){this.#k(),this.#i?.slide(e)}confirm(){this.#k(),this.#i?.confirm()}decline(){this.#k(),this.#i?.decline()}redo(e){let{notebook:t}=this.#r;if(t.run===void 0)return;let n=lV(t.run,e);this.#w({...t,run:n}),this.#C({screen:`bench`,line:``}),this.#i?.undo(n,{},()=>{this.#g(),this.#i?.follow(n)})}choose(e,t){this.#C({settings:{...this.#r.settings,[e]:t}}),gA(this.#n,e,t),this.#e.muted=!this.#r.settings.sound,this.#e.wake()}async#b(e){let t=this.#i?.photograph(fK.width,fK.height);if(t===void 0)return;let n=await iq(e,t,`${location.host}${location.pathname}`.replace(/\/$/u,``));this.#r.bulletin!==void 0&&URL.revokeObjectURL(this.#r.bulletin.url),this.#f=new File([n],`bulletin-de-marche-${e.serial}.jpg`,{type:n.type}),this.#C({bulletin:{entry:e,url:URL.createObjectURL(n),way:wJ(this.#f)}})}#x(){let{hash:e,pathname:t,search:n}=location;if(!e.startsWith(`#defi=`))return;history.replaceState(null,``,t+n);let r=sq(e);r===void 0?this.#C({line:`Le lien de ce défi est abîmé.`}):this.#l===void 0?this.#w(vq(this.#r.notebook,r)):(this.#l=vq(this.#l,r),SJ(this.#n,this.#l))}get#S(){return this.#r.notebook.run}#C(e){this.#r={...this.#r,...e};for(let e of this.#t)e()}#w(e){this.#C({notebook:e}),this.#l===void 0&&SJ(this.#n,e)}async#T(e,t){let n;try{n=await uS({...window.watchRequest,signal:t,onProgress:e=>this.#C({loaded:e*.98})})}catch(e){if(t.aborted)return;throw this.#C({failure:`network`}),e}try{this.#i=this.#E(e,n)}catch(e){throw this.#C({failure:`graphics`}),e}this.#i.exhibit(!0),this.#I();let r=()=>t.aborted;await this.#i.stage.prepare(),r()||(this.#i.tick(0),await this.#i.stage.finish(),r()||(this.#C({loaded:1}),this.#m=performance.now(),this.#c=requestAnimationFrame(this.#O)))}#E(e,t){return new lK(e,t,this.overlay,this.#e,{show:e=>this.#C({cues:{...this.#r.cues,...e}}),tray:e=>this.#C({tray:e,cues:{}}),say:e=>this.#F(e),whisper:e=>this.#C({whisper:e}),settings:()=>this.#r.settings,made:e=>this.#j(e),dropped:e=>this.#N(e),takeOff:()=>this.#P(),refused:e=>this.#D(e)})}#D(e){throw cancelAnimationFrame(this.#c),this.#C({screen:`door`,failure:`graphics`}),Error(`The graphics card refuses a shader: ${e}`)}#O=e=>{if(this.#c=requestAnimationFrame(this.#O),this.#r.blind||this.#i?.stage.due(e,e<this.#h)!==!0)return;let t=Math.min(.1,Math.max(0,(e-this.#m)/1e3));this.#m=e,this.#i.tick(t)};#k(e=!1){this.#a?.toggleAttribute(`data-held`,e),this.#h=e?1/0:performance.now()+rX}#A(){let e=this.#S;e!==void 0&&(this.#g(),this.#C({screen:lD(e)?`verdict`:`bench`,line:``}),this.#i?.open(e))}#j(e){let{notebook:t}=this.#r;if(t.run===void 0)return;let n=sD(t.run,e);if(n===t.run)return;let r=oD(n,this.#g()),i=lD(r)?uV(r):r;this.#w({...t,run:i}),this.#C({line:``}),lD(r)?r.aside===void 0?this.#M(r,!0):this.#i?.rebuild(r,i,()=>this.#M(i,!1)):this.#i?.follow(r)}#M(e,t){let{repair:n}=this.#r;n===void 0?(this.#i?.follow(e),this.#C({screen:`verdict`}),this.#i?.measure(t,bq(this.#r.notebook,e)!==void 0)):this.#y(rU(n,e,(performance.now()-this.#u)/1e3))}#N(e){let{notebook:t}=this.#r;t.run!==void 0&&(this.#F(oO(t.run,e)),this.#w({...t,run:cD(t.run,e)}))}#P(){let{notebook:e}=this.#r;if(e.run===void 0)return;let t=CM(e.run);this.#w({...e,run:t}),this.#i?.follow(t)}#F(e){this.#C({line:e}),clearTimeout(this.#p),this.#p=setTimeout(()=>this.#C({line:``}),nX)}#I(){let e=this.#a?.getBoundingClientRect();if(e===void 0||e.width===0)return;let t=this.#o?.getBoundingClientRect()??e;this.#i?.stage.layOut(e.width,e.height,{x:t.x-e.x,y:t.y-e.y,width:t.width,height:t.height})}#L(e,t,n){let r=()=>e.getBoundingClientRect(),i=e=>{let{x:t,y:n}=r();return{x:e.clientX-t,y:e.clientY-n,finger:e.pointerType!==`mouse`,time:e.timeStamp/1e3}},a,o=()=>{a=void 0,this.#k(),this.#i?.cancel()};e.addEventListener(`pointerdown`,t=>{this.#r.screen!==`bench`||iX(t.target,`[data-control]`)||(a!==void 0&&t.isPrimary&&o(),a===void 0&&(t.preventDefault(),a=t.pointerId,this.#k(!0),e.setPointerCapture(t.pointerId),this.#i?.down(i(t),iX(t.target,`[data-target]`)?.dataset.target)))},{signal:n}),e.addEventListener(`pointermove`,e=>{(a===e.pointerId||a===void 0&&e.pointerType===`mouse`)&&(this.#k(a!==void 0),this.#i?.move(i(e)))},{signal:n}),e.addEventListener(`pointerup`,e=>{a===e.pointerId&&(a=void 0,this.#k(),this.#i?.up(i(e)))},{signal:n}),e.addEventListener(`pointercancel`,e=>a===e.pointerId&&o(),{signal:n}),window.addEventListener(`blur`,o,{signal:n}),t.addEventListener(`webglcontextlost`,()=>{o(),this.#C({blind:!0})},{signal:n}),t.addEventListener(`webglcontextrestored`,()=>this.#C({blind:!1}),{signal:n}),e.addEventListener(`touchstart`,e=>{iX(e.target,`[data-control]`)||e.preventDefault()},{signal:n,passive:!1}),e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:n}),document.addEventListener(`pointerdown`,()=>this.#R(!1),{signal:n,capture:!0}),document.addEventListener(`keydown`,e=>{e.key===`Tab`&&!this.#r.byKeyboard&&this.#r.screen===`bench`&&e.preventDefault(),this.#R(!0)},{signal:n,capture:!0}),document.addEventListener(`keydown`,e=>this.#B(e,!0),{signal:n}),document.addEventListener(`keyup`,e=>this.#B(e,!1),{signal:n}),document.addEventListener(`visibilitychange`,()=>{document.hidden?(this.#e.sleep(),o()):(this.#e.wake(),this.#i?.stage.refresh())},{signal:n})}#R(e){e!==this.#r.byKeyboard&&this.#C({byKeyboard:e})}get#z(){let e=this.#r.tray.find(({advised:e})=>e);return e&&`slot:${e.id}`}#B(e,t){let{target:n,key:r,repeat:i}=e,a=r===`Enter`||r===` `,o=iX(n,`[data-control]`)!==null&&(a||iX(n,`[role=slider], dialog`)!==null);this.#r.screen!==`bench`||this.#r.blind||o||i&&a||(this.#k(t),(this.#i?.key(r,t)===!0||t&&a&&this.#V(e))&&e.preventDefault())}#V({target:e,timeStamp:t}){let n=iX(e,`[data-target]`)?.dataset.target??this.#z;if(n===void 0)return!1;let r={x:0,y:0,finger:!1,time:t/1e3};return this.#i?.down(r,n),this.#i?.up(r),!0}},oX=({maker:e},t=`votre rival`)=>e===``?t:e;function sX(e,t,n){let r=e.pace?.at(-1),i=t?.[(e.pace?.length??0)-1];if(r===void 0||i===void 0||lE(rE(e))>0)return;let a=Math.round(i-r);return a===0?{words:`À égalité avec ${n}`,isAhead:!0}:{words:`${yD(Math.abs(a))} ${a>0?`d’avance`:`de retard`} sur ${n}`,isAhead:a>0}}function cX(e,t){let{run:n}=e;if(n?.pace===void 0||n.before!==void 0)return;let r=function(e,t,n){let r=_q(e,{course:t.course,isByEye:!n&&CE(t)});return bq(e,t)??(r!==void 0&&iE(r)?r:void 0)}(e,n,t);if(r===void 0)return;let i=lE(r)===0,a=function(e,t){return`since`in e?oX(e):t.every(({maker:t})=>t===e.maker)?`le record`:oX(e,`le record`)}(r,e.entries);if(n.pace.length>0)return i?sX(n,r.pace,a):void 0;let o=i&&r.spent!==void 0?`, en ${yD(r.spent)}`:``;return{words:`À battre : ${`since`in r?`${a}, `:``}${gD(r.rate)} par jour${o}`,isAhead:!1}}function lX(e,t,n=``){if(iE(e)&&!iE(t))return`plus d’élan au balancier${n}`;let r=(lE(t)-lE(e))/10;if(r!==0)return`${_D(r)} de mieux${n}`;if(t.spent===void 0||e.spent===void 0)return`aussi juste${n}`;let i=Math.round(t.spent-e.spent);return`aussi juste${n}, ${i===0?`d’un cheveu plus vite`:`en ${yD(i)} de moins`}`}function uX(e,t,n,r=``){let i=[`${gD(n.rate)} par jour`,n.spent===void 0?``:`en ${yD(n.spent)}`,r];return`${iE(n)&&!iE(e)?`Son balancier manque d’élan : elle ne peut pas gagner. `:``}${t} : ${i.filter(e=>e!==``).join(`, `)}.`}function dX(e,t){let n=cq(t),r=_q(e,n)??t;if(r!==t)return uX(t,`Record à battre`,r,r.maker===``?``:`signé ${r.maker}`);let i=_q({...e,entries:e.entries.filter(e=>e!==t)},n);return i===void 0?`C’est le premier record. Qui fera mieux ?`:`C’est le record : ${lX(t,i,` que la montre n° ${i.serial}`)}.`}function fX(e,t){if(iE(e)!==iE(t)||lE(e)!==lE(t)||e.spent===void 0||t.spent===void 0)return``;let n=Math.round(e.spent-t.spent);return n===0?` d’un cheveu`:` de ${yD(n)}`}function pX(e,t){let n=bq(e,t);if(n===void 0)return;let r=oX(n),i=dq(t,n)<0,a=i?`Vous battez ${r}`:`${xD(r)} reste devant${fX(t,n)}`;return{isWon:i,winner:`${a}.`,words:i?`${a} : ${lX(t,n)}.`:uX(t,a,n)}}var mX=e=>`${xD(oX(e))} vous défie : ${gD(e.rate)} par jour.`;function hX(e){let{course:t,rate:n,spent:r,isByEye:i=!1}=e,[a,o]=t===`whole`?[`a monté cette montre${i?``:` de cent trois pièces`}`,`Elle`]:[`a habillé ce mouvement`,`La montre`],s=[i?` sans guide`:``,r===void 0?``:` en ${yD(r)}`].filter(e=>e!==``).join(`,`);return`${xD(oX(e))} ${a}${s}. ${o} ${bD(n)}. À vous de faire ${lE(e)===0?`plus vite`:`mieux`}.`}var gX=e((e=>{var t=Symbol.for(`react.transitional.element`);function n(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=Symbol.for(`react.fragment`),e.jsx=n,e.jsxs=n})),$=e(((e,t)=>{t.exports=gX()}))(),_X={main:`bg-enamel px-7 text-night hover:bg-white`,other:`border border-thread px-5 hover:border-enamel`},vX=500;function yX({look:e,onClick:t,...r}){let[i]=n.useState(()=>performance.now());return $.jsx(`button`,{type:`button`,className:`come min-h-13 rounded-full text-[1.05rem] font-[550] disabled:opacity-40 flat:min-h-11 flat:text-[0.98rem] ${_X[e]}`,...r,onClick:e=>{e.timeStamp-i<vX?e.preventDefault():t?.(e)}})}function bX({gauge:{from:e,to:t,leftHanded:n=!1},attach:r}){let i=-90-180*(e+t);return $.jsx(`svg`,{className:`gauge`,viewBox:`-72 -72 144 144`,"aria-hidden":`true`,ref:e=>r(`gauge`,e),children:$.jsxs(`g`,{transform:`${n?`scale(-1 1) `:``}rotate(${i})`,children:[$.jsx(`circle`,{r:`60`,className:`stroke-night/45`,strokeWidth:`13`}),$.jsx(`circle`,{r:`60`,className:`stroke-enamel/25`,strokeWidth:`1.5`}),t>e&&$.jsx(`circle`,{"data-from":e,"data-to":t,r:`60`,className:`gold`,strokeWidth:`11`,pathLength:`1`,strokeDasharray:`0 ${e} ${t-e} 1`}),$.jsx(`circle`,{r:`60`,className:`measure`,strokeWidth:`4`,pathLength:`1`})]})})}var xX=`flex min-h-11 min-w-11 items-center text-ash hover:text-enamel`,SX=`size-6 fill-none stroke-current stroke-[1.6]`,CX=[[`sound`,`Son`],[`todo`,`Consignes`],[`why`,`Explications`],[`names`,`Noms des pièces`],[`marks`,`Guides dorés`]];function wX({atelier:e,scene:{settings:t}}){let r=n.useRef(null);return $.jsxs(`div`,{"data-control":!0,children:[$.jsx(`button`,{type:`button`,className:`${xX} justify-end`,"aria-label":`Réglages`,onClick:()=>r.current?.showModal(),children:$.jsxs(`svg`,{className:SX,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:[$.jsx(`path`,{d:`M3 8h9M18 8h3M3 16h3M12 16h9`}),$.jsx(`circle`,{cx:`15`,cy:`8`,r:`2.6`}),$.jsx(`circle`,{cx:`9`,cy:`16`,r:`2.6`})]})}),$.jsxs(`dialog`,{ref:r,className:`settings`,"aria-label":`Réglages`,children:[$.jsxs(`ul`,{className:`relative z-1 rounded-2xl border border-thread bg-slate px-5 py-1.5 shadow-2xl flat:grid flat:grid-cols-2 flat:gap-x-8`,children:[CX.map(([n,r])=>$.jsx(`li`,{className:`border-t border-thread first:border-0 flat:nth-2:border-0`,children:$.jsxs(`button`,{type:`button`,role:`switch`,"aria-checked":t[n],className:`flex min-h-13 w-full items-center justify-between gap-5 text-left`,onClick:()=>e.choose(n,!t[n]),children:[r,$.jsx(`span`,{className:`switch`,"aria-hidden":`true`})]})},n)),$.jsx(`li`,{className:`border-t border-thread pt-2.5 pb-3.5`,children:$.jsxs(`fieldset`,{children:[$.jsx(`legend`,{children:`Qualité de l’image`}),$.jsx(`div`,{className:`mt-2.5 flex rounded-full border border-ash p-0.5`,children:dA.map(n=>$.jsxs(`label`,{className:`quality`,"data-quality":n,children:[$.jsx(`input`,{type:`radio`,name:`quality`,className:`sr-only`,checked:t.quality===n,onChange:()=>e.choose(`quality`,n)}),fA[n]]},n))})]})})]}),$.jsx(`button`,{type:`button`,className:`fixed inset-0`,"aria-label":`Fermer`,onClick:()=>r.current?.close()})]})]})}function TX({atelier:e,scene:t,title:n,isGood:r=!1,done:i}){return $.jsxs(`header`,{className:`relative flex items-center justify-between gap-4 px-5 pt-3 [grid-area:head]`,"data-control":!0,children:[$.jsx(`button`,{type:`button`,className:xX,"aria-label":`Quitter l’établi`,onClick:()=>e.leave(),children:$.jsx(`svg`,{className:SX,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:$.jsx(`path`,{d:`m10 5-7 7 7 7`})})}),$.jsx(`p`,{className:`text-center text-[0.95rem] leading-tight text-balance ${r?`text-gold`:`text-ash`}`,children:n}),$.jsx(wX,{atelier:e,scene:t}),$.jsx(`span`,{className:`absolute inset-x-5 bottom-0 h-px bg-thread`}),$.jsx(`span`,{className:`absolute inset-x-5 bottom-0 h-px origin-left bg-gold transition-transform duration-700`,style:{transform:`scaleX(${i})`}})]})}var EX=`gardez la barre d’espace enfoncée.`,eZ=`flèches gauche et droite, enfoncées pour aller plus vite. Entrée pour valider.`,tZ={place:`Entrée prend la pièce, les flèches l’amènent, Entrée la lâche. Échap la repose.`,tighten:EX,oil:EX,seat:`Les flèches poussent l’axe jusqu’au trou.`,fit:`flèches gauche et droite, jusqu’à ce qu’il tombe.`,aim:`flèches gauche et droite, puis Entrée quand elle vise le XII.`,press:EX,spin:`barre d’espace.`,wind:`gardez la flèche vers la gauche enfoncée.`,letRun:`gardez la flèche vers la gauche enfoncée.`,rock:`Entrée pousse la fourchette, d’un côté puis de l’autre.`,lower:`flèche vers le bas, par petits coups.`,close:`gardez la flèche vers la droite enfoncée, jusqu’au clac.`,beat:eZ,regulate:eZ,turnOver:`flèche vers la droite.`,check:`gardez la flèche vers la gauche enfoncée.`,pull:`flèche vers le haut.`,push:`flèche vers le bas, puis gauche ou droite jusqu’au clic.`,dust:`les flèches déplacent la lumière, Entrée souffle le grain qui brille. Puis Tab et Entrée pour finir.`,time:`Entrée.`},nZ=-.5,rZ=[214,170,108],iZ=[{from:0,to:.32,lean:-.8},{from:.32,to:.6,lean:0},{from:.6,to:.88,lean:.8}],aZ=.09;function oZ(e,t){let n=Math.max(0,Math.cos(e-nZ)),r=Math.min(1,1.35*Math.cos(t));return`rgb(${rZ.map(e=>Math.round(r*(e*(.16+.72*n)+118*n**14))).join(` `)})`}function sZ(e,t){let n=e.getContext(`2d`);if(n===null)return;let r=Math.min(2,devicePixelRatio),{clientWidth:i,clientHeight:a}=e,[o,s]=[Math.round(i*r),Math.round(a*r)];[e.width,e.height]=[o,s];let c=e=>o/2*(1+Math.sin(Math.max(-Math.PI/2,Math.min(Math.PI/2,e)))),l=2*Math.PI/88;for(let e=t%l-Math.PI/2-l;e<Math.PI/2;e+=l)for(let{from:t,to:r,lean:i}of iZ){let[a,o]=[c(e+t*l),c(e+r*l)];n.fillStyle=oZ(e+i,Math.max(-Math.PI/2,Math.min(Math.PI/2,e))),n.fillRect(a,0,o-a,s)}let u=n.createLinearGradient(0,0,0,s);u.addColorStop(0,`rgb(255 244 214 / 0.5)`),u.addColorStop(aZ,`rgb(255 244 214 / 0.12)`),u.addColorStop(.09999999999999999,`rgb(0 0 0 / 0.35)`),u.addColorStop(.3,`rgb(0 0 0 / 0)`),u.addColorStop(.7,`rgb(0 0 0 / 0)`),u.addColorStop(.9,`rgb(0 0 0 / 0.3)`),u.addColorStop(.91,`rgb(0 0 0 / 0.5)`),u.addColorStop(1,`rgb(0 0 0 / 0.8)`),n.globalCompositeOperation=`source-atop`,n.fillStyle=u,n.fillRect(0,0,o,s),n.globalCompositeOperation=`source-over`}var cZ=.8,lZ={every:4,most:12},uZ={ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,PageDown:-10,PageUp:10};function dZ({slider:{label:e,min:t,max:r,step:i,pace:a,value:o,text:s,ends:c},focus:l,onSlide:u,onEnter:d}){let[f,p]=n.useState(o),[m,h]=n.useState(0),g=n.useRef(void 0),_=n.useRef(0),v=n.useRef(null),y=n.useRef(null);n.useEffect(()=>{l&&v.current?.focus()},[l]),n.useLayoutEffect(()=>{y.current!==null&&sZ(y.current,m)},[m]);let b=e=>{let n=Math.min(r,Math.max(t,e));return p(Math.round(n/i)*i),u(Math.round(n/i)*i),n},x=({clientX:e,timeStamp:t,currentTarget:n})=>{let r=g.current;if(r===void 0)return;let i=e-r.x,o=Math.abs(i)/Math.max(1,t-r.time),s=a[0]+(a[1]-a[0])*Math.min(1,o/cZ)**2,c=n.clientWidth/2;h(e=>e+i/c),g.current={x:e,time:t,value:b(r.value+i*s)}},S=()=>{g.current=void 0};return $.jsxs(`div`,{className:`flex w-full max-w-md items-center gap-3 text-[0.9rem] text-ash`,children:[$.jsx(`span`,{className:`w-14 text-right`,children:c[0]}),$.jsx(`div`,{ref:v,role:`slider`,tabIndex:0,"aria-label":e,"aria-valuemin":t,"aria-valuemax":r,"aria-valuenow":f,"aria-valuetext":s,className:`h-13 flex-1 touch-none`,onPointerDown:e=>{e.currentTarget.setPointerCapture(e.pointerId),g.current={x:e.clientX,time:e.timeStamp,value:f}},onPointerMove:x,onPointerUp:S,onPointerCancel:S,onKeyDown:e=>{e.key===`Enter`&&!e.repeat&&d();let t=uZ[e.key];if(t===void 0)return;e.preventDefault(),_.current=e.repeat?_.current+1:0;let n=Math.min(lZ.most,1+Math.floor(_.current/lZ.every));h(m+Math.sign(t)*2*Math.PI/88),b(f+t*n*i)},children:$.jsx(`canvas`,{className:`block h-full w-full`,ref:y})}),$.jsx(`span`,{className:`w-14`,children:c[1]})]})}function fZ({attach:e,className:t}){return $.jsx(`div`,{className:`strip ${t}`,"aria-hidden":`true`,children:$.jsx(`canvas`,{className:`paper block h-full w-full`,ref:t=>e(`paper`,t)})})}var pZ={duration:320,easing:`cubic-bezier(0.2, 0.7, 0.2, 1)`};function mZ({items:e,attach:t,names:r,marks:i,focus:a}){let o=n.useRef(null),s=n.useRef(new Map),c=e.find(e=>e.advised)?.id;return n.useEffect(()=>{a&&c!==void 0&&o.current?.querySelector(`[data-target="slot:${c}"]`)?.focus()},[a,c]),n.useLayoutEffect(()=>{let e=s.current,t=new Map;for(let n of o.current?.querySelectorAll(`[data-name]`)??[]){let r=n.dataset.name??``,i=n.offsetLeft;t.set(r,i);let a=(e.get(r)??i)-i;a!==0&&!dO()&&n.animate({translate:[`${a}px`,`0px`]},pZ)}s.current=t}),$.jsx(`ul`,{ref:e=>{o.current=e,t(`tray`,e)},className:`absolute inset-0 mx-auto flex max-w-3xl justify-center px-3 pb-2 transition-transform duration-500 motion-reduce:transition-none ${e.length===0?`translate-y-40`:``}`,children:e.map(({id:e,label:n,advised:a})=>$.jsx(`li`,{className:`grow basis-auto border-l border-thread first:border-0 min-[400px]:basis-0`,children:$.jsxs(`button`,{type:`button`,"data-target":`slot:${e}`,"aria-current":a?`step`:void 0,className:`flex h-full w-full flex-col items-center justify-end gap-1 px-1 pb-1`,children:[$.jsx(`span`,{className:`w-full flex-1`,ref:n=>t(`slot:${e}`,n)}),$.jsx(`span`,{className:`text-center text-[clamp(0.68rem,3.2vw,0.82rem)] leading-tight ${a&&i?`text-gold`:`text-ash`} ${r?``:`sr-only`}`,"data-name":e,children:n}),!r&&$.jsx(`span`,{className:`h-0.5 w-7 rounded-full ${a&&i?`bg-gold`:``}`})]})},e))})}function hZ({moment:e,explains:t}){let n=[e?.line,t&&e?.why].filter(e=>typeof e==`string`).join(` `);return e?.title!==void 0&&$.jsxs(`div`,{className:`moment pointer-events-none absolute inset-x-0 bottom-0 px-5 pb-24 flat:top-0 flat:flex flat:flex-col flat:justify-end flat:pb-8 desk:p-10`,"data-passes":e.passes&&``,role:`status`,children:[$.jsx(`p`,{className:`rises font-display text-[3.6rem] leading-[0.9] desk:text-[6rem]`,children:TD(e.title)},e.title),$.jsx(`p`,{className:`rises mt-2 min-h-[3lh] max-w-[24rem] text-[1.06rem] leading-snug text-balance desk:mt-3 desk:text-xl`,children:TD(n)},n)]})}function gZ({className:e,isKnown:t,children:n}){return $.jsx(`p`,{className:`mt-2 leading-snug ${e}`,"data-known":t?``:void 0,children:TD(n)})}function _Z({cues:e,tray:t,byKeyboard:r},i){let a=n.useRef(null),o=r&&e.slider===void 0&&t.length===0?`${i.id} ${e.confirm??``}`:void 0;return n.useEffect(()=>{o!==void 0&&a.current?.focus({preventScroll:!0})},[o]),a}function vZ({run:e,step:t,scene:n,gesture:r}){let{line:i,cues:a,byKeyboard:o,notebook:s,settings:c}=n,{todo:l,why:u}=a.card??mw(e.course,t,r,c.marks),d=a.card!==void 0,f=!c.why&&!d&&Tq(s,r,c.marks),p=_Z(n,t);return $.jsxs(`section`,{className:`card pointer-events-none relative self-start px-5 pt-3 pb-12 outline-none [grid-area:card] desk:self-center desk:pl-10`,ref:p,tabIndex:-1,children:[$.jsxs(`div`,{"aria-live":`polite`,children:[$.jsx(`h2`,{className:`font-display text-[2.1rem] leading-none font-[400] desk:text-[3.4rem]`,children:t.title}),$.jsx(gZ,{className:`text-[1.06rem] text-balance desk:mt-5 desk:text-xl ${c.todo?``:`sr-only`}`,isKnown:f,children:l},[r?.id,l].join(` `))]}),$.jsx(`p`,{className:`mt-2 text-[0.95rem] leading-snug text-pretty text-rust empty:hidden desk:mt-4 desk:text-base ${i===``?``:`cause`}`,role:`status`,children:TD(i)}),c.why&&i===``&&$.jsx(gZ,{className:`why text-[0.9rem] text-ash desk:mt-4 desk:text-base`,isKnown:!d&&Cq(s,t),children:u},u),c.todo&&o&&r&&$.jsx(gZ,{className:`text-[0.9rem] text-ash`,isKnown:f,children:`Au clavier : ${tZ[r.kind]}`},r.id)]})}function yZ({atelier:e,scene:t,step:n,run:r}){let i=cX(t.notebook,t.settings.marks);return $.jsx(TX,{atelier:e,scene:t,title:TD(i?.words??(t.settings.why?_w(n.stage).title:``)),isGood:i?.isAhead,done:uD(r)})}var bZ=e=>e?.focus({preventScroll:!0});function xZ(){return $.jsx(`div`,{className:`absolute inset-0 z-10 flex flex-col justify-end bg-night px-5 pb-24 outline-none desk:justify-center desk:px-16 flat:pb-8`,"data-control":!0,role:`status`,tabIndex:-1,ref:bZ,children:$.jsxs(`div`,{className:`patient`,children:[$.jsx(`p`,{className:`font-display text-[3.6rem] leading-[0.9] desk:text-[6rem] flat:text-[2.6rem]`,children:`L’image s’est éteinte.`}),$.jsx(`p`,{className:`mt-2 mb-5 max-w-[24rem] text-[1.06rem] leading-snug text-balance`,children:`Votre appareil en avait besoin ailleurs. La montre est gardée, là où vous en étiez.`}),$.jsx(yX,{look:`main`,onClick:()=>location.reload(),children:`Rallumer`})]})})}var SZ=`min-h-11 content-center text-[0.9rem] text-enamel underline underline-offset-4`,CZ=n.createContext(``);function wZ(){return $.jsx(`a`,{className:SZ,href:n.use(CZ),children:`Le CV de Benjamin Rouanet`})}function TZ({atelier:e,bulletin:{entry:t,url:n,way:r}}){let i=r===`send`?`Envoyer le bulletin`:`Enregistrer le bulletin`;return $.jsxs(`div`,{className:`relative aspect-4/5 w-[min(100cqw,80cqh)]`,children:[$.jsx(`img`,{className:`bulletin rounded-[2px] shadow-2xl outline-none`,src:n,alt:function(e){let{serial:t,day:n,rate:r,maker:i}=e,a=tq(e).map(([e,t])=>`${e} : ${t}.`),o=i===``?[]:[`${EK(e)} ${i}.`];return[`Bulletin de marche, montre n° ${t}, ${wD(n)}. Elle ${bD(r)}.`,`${sE(e)}.`,...a,...o].join(` `)}(t),ref:bZ,tabIndex:-1}),$.jsx(`button`,{type:`button`,className:`absolute top-2 right-2 grid size-11 place-items-center rounded-full bg-night/60 text-enamel hover:bg-night`,"aria-label":i,title:i,onClick:()=>e.handOver(),children:$.jsx(`svg`,{className:SX,viewBox:`0 0 24 24`,"aria-hidden":`true`,children:$.jsx(`path`,{d:r===`send`?`M12 15V3M8 7l4-4 4 4M8 10H5v11h14V10h-3`:`M12 3v12M8 11l4 4 4-4M5 15v6h14v-6`})})})]})}var EZ=`Et sans les guides dorés ?
Ils se rallument dans les réglages.`;function eQ({atelier:e,entry:t,isAnswer:r}){let[i,a]=n.useState(!1);return $.jsx(yX,{look:r?`main`:`other`,onClick:()=>void e.challenge(t).then(a),children:$.jsx(`span`,{"aria-live":`polite`,children:i?`Lien copié`:r?`Renvoyer le défi`:`Lancer un défi`})})}function tQ({atelier:e,scene:t,entry:n}){let{notebook:r,settings:i}=t,{run:a}=r,o=pX(r,n),s=o?.isWon===!0,c=i.marks&&a===void 0&&o===void 0&&Sq(r,n),l=()=>{c&&e.choose(`marks`,!1),e.begin(n.course)},u=s?`other`:`main`,d=a?$.jsxs(yX,{look:u,onClick:()=>e.resume(),children:[`Reprendre la montre n° `,a.serial]},`another`):$.jsx(yX,{look:u,onClick:l,children:c?`Essayer sans guide`:`Une autre montre`},`another`),f=$.jsx(eQ,{atelier:e,entry:n,isAnswer:s},n.serial);return $.jsxs(`div`,{className:`flex flex-wrap items-center justify-center gap-3 max-[429px]:gap-x-2 max-[429px]:[&>button]:px-3 flat:flex-1 flat:flex-col flat:items-start`,children:[$.jsx(`p`,{className:`w-full text-center leading-snug text-balance whitespace-pre-line text-gold flat:text-left`,children:TD(c?EZ:o?.words??dX(r,n))}),s&&f,d,o===void 0&&f,$.jsx(wZ,{})]})}var nQ={src:`/montre-gousset/jeu/_astro/lying-1680.CpZHcnai.avif`,width:1680,height:1680,format:`avif`},rQ={src:`/montre-gousset/jeu/_astro/lying-1120.CPAzW6Dl.avif`,width:1120,height:1120,format:`avif`},iQ={src:`/montre-gousset/jeu/_astro/lying-640.Dw-xPgVa.avif`,width:640,height:640,format:`avif`},aQ={src:`/montre-gousset/jeu/_astro/lying-1120.DS3hOgWU.webp`,width:1120,height:1120,format:`webp`},oQ={src:`/montre-gousset/jeu/_astro/upright-1120.DD6iO5O_.avif`,width:1120,height:1120,format:`avif`},sQ={src:`/montre-gousset/jeu/_astro/upright-640.D9WrTOSz.avif`,width:640,height:640,format:`avif`},cQ={src:`/montre-gousset/jeu/_astro/upright-1120.3iMnu0iE.webp`,width:1120,height:1120,format:`webp`},lQ=`(orientation: landscape)`,uQ=(...e)=>e.map(({src:e,width:t})=>`${e} ${t}w`).join(`, `);function dQ(){return $.jsxs(`picture`,{children:[$.jsx(`source`,{media:lQ,type:`image/avif`,srcSet:uQ(iQ,rQ,nQ),sizes:`min(55vw, 100vh)`}),$.jsx(`source`,{type:`image/avif`,srcSet:uQ(sQ,oQ),sizes:`100vw`}),$.jsx(`source`,{media:lQ,srcSet:aQ.src}),$.jsx(`img`,{className:`still`,src:cQ.src,alt:``,fetchPriority:`high`})]})}var fQ={network:`Le jeu n’est pas arrivé jusqu’ici. Rechargez la page.`,graphics:`Ce navigateur ne sait pas dessiner la montre. Essayez avec un autre.`},pQ=`max-w-md text-[1.1rem] leading-snug text-pretty desk:text-[1.25rem] flat:text-[0.98rem]`,mQ=`block text-[0.85rem] leading-tight font-[400] opacity-75 flat:hidden`;function hQ(e,t){if(e===void 0)return t?`Sans guide, le record est à prendre.`:`Avec le son, vous l’entendrez battre.`;let n=e.maker===``?``:`, signé ${e.maker}`;return`Record${t?` sans guide`:``} : ${gD(e.rate)} par jour${n}.`}function gQ({loaded:e,children:t}){return $.jsxs(`span`,{className:`grid grid-cols-[minmax(0,1fr)] *:[grid-area:1/1]`,children:[$.jsxs(`span`,{className:e===1?`invisible`:``,children:[`L’établi se prépare`,$.jsxs(`span`,{"aria-hidden":`true`,children:[`, `,Math.round(e*100),` %`]}),$.jsx(`noscript`,{children:`. Il lui faut JavaScript, que ce navigateur ne laisse pas passer.`})]}),$.jsx(`span`,{className:`truncate ${e===1?``:`invisible`}`,children:TD(t)})]})}function _Q({atelier:e,run:t,rival:n,isIdle:r,isReady:i}){return $.jsxs($.Fragment,{children:[$.jsx(`p`,{className:`${pQ} ${t||n||r?`invisible`:``}`,children:`Une montre de poche, cent trois pièces, et vos mains. À la fin, un appareil dira combien de secondes elle gagne ou perd par jour.`}),t===void 0&&n!==void 0&&$.jsx(`p`,{className:pQ,children:TD(hX(n))}),t&&$.jsx(yX,{look:`main`,disabled:!i,onClick:()=>e.resume(),children:uD(t)===1?`Revoir la montre n° ${t.serial}`:`Reprendre la montre n° ${t.serial}`}),r&&$.jsxs(yX,{look:`main`,disabled:!i,onClick:()=>e.takeIn(),children:[`Décottage`,$.jsx(`small`,{className:mQ,children:`une montre revient, trouvez ce qui la gêne`})]})]})}function vQ({atelier:e,run:t,rival:n,isIdle:r,isReady:i}){let a=t!==void 0||r,o=a?void 0:n?.course??`whole`,s=(t,r,a)=>$.jsxs(yX,{look:t===o?`main`:`other`,disabled:!i,onClick:()=>e.begin(t),children:[t===n?.course?`Relever le défi`:r,$.jsx(`small`,{className:mQ,children:a})]});return $.jsxs($.Fragment,{children:[s(`whole`,a?`Une autre montre`:`Commencer`,`la montre entière, dix minutes`),s(`casing`,`Posage et emboîtage`,`le cadran, les aiguilles, la boîte`)]})}var yQ=`flex min-h-16 w-full items-center justify-between gap-5 border-t border-thread py-2.5 text-left hover:border-enamel`,bQ=`whitespace-nowrap font-display text-[1.9rem] leading-none tabular-nums`,xQ=({serial:e,course:t})=>`Montre n° ${e}${t===`casing`?`, posage et emboîtage`:``}`;function SQ({run:e,onTake:t}){let n=uD(e);return $.jsxs(`button`,{type:`button`,className:yQ,onClick:t,children:[$.jsxs(`span`,{className:`leading-snug`,children:[xQ(e),$.jsx(`span`,{className:`block text-[0.88rem] text-ash`,children:n===1?`finie, à signer`:`à finir`})]}),$.jsxs(`span`,{className:`${bQ} text-ash`,children:[Math.floor(n*100),` %`]})]})}function CQ({entry:e,isBest:t,onShow:n}){let{maker:r,day:i,rate:a,spent:o,isByEye:s=!1}=e;return $.jsxs(`button`,{type:`button`,className:yQ,onClick:n,children:[$.jsxs(`span`,{className:`leading-snug`,children:[xQ(e),s&&`, sans guide`,$.jsxs(`span`,{className:`block text-[0.88rem] text-ash`,children:[r===``?``:`${r}, `,wD(i),o===void 0?``:`, en ${yD(o)}`,t&&$.jsx(`span`,{className:`text-gold`,children:TD(` : la meilleure`)})]})]}),$.jsx(`span`,{className:`${bQ} ${t?`text-gold`:``}`,children:gD(a)})]})}var wQ={up:`Cadran en haut`,down:`Cadran en bas`,hung:`Pendue`},TQ=new Intl.NumberFormat(`fr-FR`,{maximumFractionDigits:0,signDisplay:`exceptZero`}),EQ=40,e$=3,t$=`max-w-sm text-[1.02rem] leading-snug text-balance desk:text-xl flat:max-w-none flat:text-[0.95rem]`,n$=`record-paper block h-11 w-full rounded-[2px] desk:h-[clamp(2.2rem,(100dvh-29rem)/3,5rem)] flat:h-8`;function r$({atelier:e,position:t,heard:n}){let r=n.figures[t],[i,a]=r===void 0?[``,``]:[`${Math.round(r.swing)}°`,TQ.format(r.rate)],o=n.position===t;return $.jsxs(`button`,{type:`button`,className:`grid w-full grid-cols-[6.4rem_minmax(0,1fr)] items-center gap-x-2 text-left desk:block flat:grid-cols-[8rem_minmax(0,1fr)]`,"aria-label":`${wQ[t]}${r?` : élan ${i}, ${a} secondes par jour`:``}`,"aria-pressed":o,onClick:()=>e.lay(t),children:[$.jsxs(`span`,{className:`text-[0.8rem] leading-[1.15] tabular-nums *:block desk:mb-2 desk:flex desk:gap-4 desk:text-base flat:flex flat:flex-wrap flat:gap-x-2 ${o?``:`text-ash`}`,children:[$.jsx(`span`,{className:`desk:mr-auto flat:w-full`,children:wQ[t]}),$.jsx(`span`,{className:`min-h-[1lh]`,children:r&&`élan ${i}`}),$.jsx(`span`,{children:r&&`${a} s/j`})]}),$.jsxs(`span`,{className:`relative block transition-[filter] duration-300 ${o?``:`brightness-[0.62]`}`,children:[$.jsx(`canvas`,{className:n$,ref:n=>e.overlay.attach(`paper:${t}`,n)}),$.jsx(`span`,{className:`absolute top-0 left-1/2 pl-1 text-[0.62rem] leading-none text-night/70 desk:text-[0.72rem]`,children:`1 min`})]})]})}function i$({atelier:e,isMended:t}){let r=n.useRef(void 0);return $.jsx(`div`,{className:`[grid-area:show] ${t?``:`-mb-[7rem] desk:mb-0 flat:mb-0`}`,ref:e.leaveRoom,onPointerDown:({clientX:e})=>{r.current=e},onPointerUp:({clientX:t})=>{r.current!==void 0&&Math.abs(t-r.current)>EQ&&e.turnOver(),r.current=void 0}})}function a$({atelier:e,repair:t,heard:n}){let r=(t,{clientX:r,clientY:i,detail:a})=>{if(a===0)return t;let o=t=>{let{x:n,y:a}=e.overlay.middleOf(`suspect:${t}`)??{x:1/0,y:0};return Math.hypot(n-r,a-i)};return n.inSight.reduce((e,t)=>o(t)<o(e)?t:e,t)};return $.jsx(`div`,{className:`contents`,role:`group`,"aria-label":`Les pièces à soupçonner`,"data-control":!0,children:t.suspects.filter(({id:e})=>n.inSight.includes(e)).map(({id:t,name:i})=>$.jsx(`button`,{type:`button`,className:`suspect`,"aria-label":i,"aria-pressed":n.chosen===t,ref:n=>e.overlay.attach(`suspect:${t}`,n),onClick:n=>e.suspect(r(t,n))},t))})}function o$(e,{hasStopped:t,position:n,figures:r}){if(t&&n===`down`)return`De ce côté, plus rien ne bat.`;let i=oU(e);if(i!==void 0)return i;let a=e.number>e$;return t?`Elle s’est arrêtée.${a?``:` Touchez la pièce en cause.`}`:vH(e.number)&&sU(e)&&wV.every(e=>r[e])?`L’appareil ne lui trouve rien. Et pourtant, elle revient.`:a?``:`Une montre finie revient. Touchez la pièce en cause.`}function s$({atelier:e,repair:t,heard:n}){let r=t.suspects.find(({id:e})=>e===n.chosen),i=r?.hint??o$(t,n);return $.jsxs($.Fragment,{children:[$.jsxs(`div`,{className:`flex min-h-[5.4rem] flex-col justify-end gap-1.5 flat:min-h-[4.2rem] flat:gap-0.5`,role:`status`,"data-told":i===``?void 0:``,children:[r&&$.jsx(`p`,{className:`font-display text-[1.9rem] leading-none text-gold desk:text-[3rem] flat:text-[1.5rem]`,children:r.name}),$.jsx(`p`,{className:t$,children:TD(i)})]}),$.jsxs(`div`,{className:`flex flex-wrap gap-3`,children:[$.jsx(yX,{look:`main`,disabled:r===void 0,onClick:()=>r&&e.openAt(r.id),children:`Ouvrir`}),$.jsx(yX,{look:`other`,onClick:()=>e.turnOver(),children:`Retourner`})]})]})}function c$({atelier:e,scene:t,repair:n}){let{mendedIn:r=0}=n,{row:i,longest:a}=t.returns,o=i>1?` ${i} de suite.`:``,s=a>i?` Record : ${a}.`:``,c=cU(SH(n.number))===void 0?`Trouvé`:`Elle repart`;return $.jsxs($.Fragment,{children:[$.jsx(`p`,{className:`font-display text-[2.4rem] leading-none text-gold outline-none desk:text-[min(4rem,7dvh)] flat:text-[1.7rem]`,tabIndex:-1,ref:bZ,children:i>0?`Du premier coup`:c}),$.jsx(`p`,{className:t$,"data-told":!0,children:TD(oU(n)??``)}),$.jsxs(`div`,{className:`flex flex-col items-start gap-[inherit] flat:flex-row-reverse flat:items-center flat:gap-4`,children:[$.jsx(`p`,{className:`text-[0.95rem] text-ash desk:text-base`,children:TD(`${SD(yD(r))}${o}${s}`)}),$.jsx(yX,{look:`main`,onClick:()=>e.takeIn(),children:`La suivante`})]})]})}var l$=new Intl.NumberFormat(`fr-FR`,{maximumFractionDigits:0});function u$({atelier:e,told:t}){let{attach:n}=e.overlay;return $.jsxs($.Fragment,{children:[$.jsx(fZ,{className:`lit pointer-events-none mx-5 mt-3 h-20 [grid-area:paper]`,attach:n}),$.jsx(`div`,{className:`pointer-events-none relative [grid-area:show]`,ref:e.leaveRoom,children:$.jsx(`p`,{className:`absolute top-3 right-6 font-display text-[2.6rem] leading-none tabular-nums`,ref:e=>n(`hour`,e),"aria-hidden":`true`})}),$.jsxs(`main`,{className:`sheet flex min-h-0 flex-col justify-between gap-3 px-5 pb-4 desk:px-10 desk:pt-8 desk:pb-10`,"data-control":!0,children:[$.jsx(`ul`,{className:`told min-h-0 flex-1 overflow-hidden`,"aria-live":`polite`,"aria-label":`Ce que la journée révèle`,children:t.toReversed().map(({words:e,isSlip:t})=>$.jsx(`li`,{className:`cause py-1.5 text-[1.1rem] leading-snug desk:py-2.5 desk:text-[1.6rem] ${t?`text-rust`:``}`,children:TD(e)},e))}),$.jsx(`div`,{children:$.jsx(yX,{look:`other`,"data-confirm":!0,onClick:()=>e.confirm(),children:`Passer`})})]})]})}function d$({run:{before:e},className:t}){return e!==void 0&&$.jsxs(`p`,{className:`text-ash tabular-nums ${t}`,children:[$.jsx(`span`,{className:`sr-only`,children:`Avant de la rouvrir : `}),$.jsx(`s`,{className:`decoration-1`,children:gD(e)})]})}function f$({notebook:e,run:t,reading:n}){let{serial:r,course:i,spent:a}=t,o=pX(e,{...n,serial:r,course:i,spent:a})?.winner;return $.jsxs(`main`,{className:`figure absolute inset-0 flex flex-col items-center justify-center px-5 text-center`,role:`status`,children:[$.jsx(d$,{run:t,className:`mb-8 font-display text-[2.6rem] leading-none`}),$.jsx(`p`,{className:`font-display text-[8.6rem] leading-[0.8] font-[330] tabular-nums desk:text-[min(14rem,16vw)] flat:text-[min(8.6rem,20vw)]`,children:gD(n.rate)}),$.jsx(`p`,{className:`after mt-3 font-display text-[2rem] leading-none [--wait:0.8s]`,children:`par jour`}),$.jsx(`p`,{className:`after mt-6 font-display text-[2.3rem] leading-tight text-gold [--wait:1.7s]`,children:sE(n)}),o!==void 0&&$.jsx(`p`,{className:`after mt-5 text-[1.25rem] leading-tight [--wait:2.7s]`,children:TD(o)})]})}function p$({run:e,reading:t,explains:n,redo:r}){let i=uO(t),a=function(e){let t=uO(e);return t!==void 0&&t!==e.regulation?t:t!==void 0&&iE(e)?void 0:e.causes.find(({seconds:e})=>e<0)}(t),o=[`Amplitude ${Math.round(t.swing)}° : l’élan du balancier, 280° au mieux. Moins il en a, plus ce mouvement retarde.`,cE(t)??``,nO(e).join(` · `)],s=n?o.filter(e=>e!==``):[];return $.jsxs(`ul`,{className:`mt-4`,"aria-label":`D’où viennent ces secondes`,children:[cO(t).map(o=>$.jsxs(`li`,{className:`border-t border-thread py-2.5`,children:[$.jsxs(`div`,{className:`flex items-baseline justify-between gap-5`,children:[$.jsxs(`span`,{className:`leading-snug`,children:[TD(o.fault),` `,n&&$.jsx(`span`,{className:`block text-[0.88rem] text-ash`,children:TD(o.effect)}),o===i&&$.jsx(`span`,{className:`block text-[0.88rem] text-gold`,children:TD(`Sans cela : ${sE(o.without)}.`)})]}),$.jsx(`span`,{className:`whitespace-nowrap tabular-nums`,children:gD(o.seconds)})]}),o===a&&$.jsxs(`div`,{className:`pt-3 pb-1`,children:[$.jsx(yX,{look:`other`,"data-redo":!0,onClick:()=>r(o.gesture),children:`Reprendre ce geste`}),n&&$.jsx(`p`,{className:`mt-2 text-[0.88rem] leading-snug text-balance text-ash`,children:TD(function(e,t){let{again:n}=cV(e,t);return n.length===0?`La montre s’ouvre jusque-là et le dégât est réparé. Refaites le geste : le reste reprendra sa place tout seul.`:`Le fond s’ouvre et le balancier reçoit un axe neuf. Refaites le geste, puis le repère et le réglage : le reste reprendra sa place tout seul.`}(e,o.gesture))})]}),o===t.regulation&&dV(t)&&$.jsx(`div`,{className:`pt-3 pb-1`,children:$.jsx(yX,{look:`other`,"data-retouch":!0,onClick:()=>r(o.gesture),children:`Rouvrir le fond et retoucher`})})]},o.fault)),s.map(e=>$.jsx(`li`,{className:`border-t border-thread py-2.5 text-[0.88rem] leading-snug text-ash`,children:TD(e)},e))]})}function m$({atelier:e,first:t}){let[r,i]=n.useState(t);return $.jsxs(`form`,{className:`flex items-end gap-3`,onSubmit:t=>{t.preventDefault(),e.sign(r.trim())},children:[$.jsxs(`label`,{className:`min-w-0 flex-1 text-[0.88rem] text-ash`,children:[`Signée par`,$.jsx(`input`,{className:`mt-1 block min-h-13 w-full rounded-[3px] border border-thread bg-slate px-3 text-[1.05rem] text-enamel select-text`,value:r,maxLength:24,autoComplete:`off`,onChange:e=>i(e.target.value)})]}),$.jsx(yX,{type:`submit`,look:`main`,children:`Signer`})]})}function h$({atelier:e,scene:t,run:n,reading:r}){return $.jsxs($.Fragment,{children:[$.jsx(TX,{atelier:e,scene:t,title:`Montre n° ${n.serial}`,done:1}),$.jsx(`div`,{className:`pointer-events-none [grid-area:show]`,ref:e.leaveRoom}),$.jsxs(`main`,{className:`sheet flex min-h-0 flex-col px-5 pb-4`,"data-control":!0,children:[$.jsxs(`section`,{className:`report min-h-0 flex-1 overflow-y-auto pr-3 pb-8 flat:pt-4`,"aria-label":`Le verdict`,tabIndex:0,children:[$.jsxs(`h1`,{className:`font-display text-[4rem] leading-[0.82] font-[330] tabular-nums outline-none desk:text-[4.6rem] flat:text-[3rem]`,"data-rate":r.rate.toFixed(2),ref:bZ,tabIndex:-1,"aria-describedby":`worth`,children:[gD(r.rate),` `,$.jsx(`span`,{className:`text-[1.7rem]`,children:`par jour`})]}),$.jsx(d$,{run:n,className:`mt-2 text-[1.02rem]`}),$.jsxs(`p`,{className:`mt-3 text-[1.02rem] leading-snug`,id:`worth`,children:[$.jsx(`span`,{className:`block font-display text-[1.75rem] leading-tight text-gold`,children:sE(r)}),` `,TD(function(e){let t=Math.abs(e*7);return t<1.5?`Dans une semaine, elle sera encore à l’heure.`:`Dans une semaine, elle aura ${t<90?`${l$.format(t)} secondes`:`${l$.format(t/60)} minutes`} ${e<0?`de retard`:`d’avance`}.`}(r.rate)+function(e){let t=Math.round(e);return t<240?` Son balancier manque d’élan : ${t}°, il en faut 240.`:``}(r.swing))]}),$.jsx(p$,{run:n,reading:r,explains:t.settings.why,redo:t=>e.redo(t)})]}),$.jsx(m$,{atelier:e,first:t.notebook.entries.at(-1)?.maker??``})]})]})}var g$={door:function({atelier:e,scene:t}){let{notebook:n,loaded:r,failure:i,line:a}=t,o=t===tX?``:void 0,{run:s,shelf:c,entries:l}=n,u=!t.settings.marks,d=xq(n),f=r===1&&i===void 0,p=s===void 0&&d===void 0&&l.length>0,m={atelier:e,run:s,rival:d,isIdle:p,isReady:f},h=d!==void 0&&s!==void 0?mX(d):hQ(_q(n,{course:`whole`,isByEye:u}),u);return $.jsxs($.Fragment,{children:[$.jsx(`div`,{className:`pointer-events-none [grid-area:show]`,ref:e.leaveRoom,children:$.jsx(dQ,{})}),$.jsxs(`main`,{className:`sheet flex min-h-0 flex-col gap-4 overflow-y-auto px-6 pt-3 pb-7 desk:gap-7 desk:pt-6 flat:justify-center-safe flat:gap-3 flat:py-3`,"data-control":!0,children:[$.jsx(`h1`,{className:`font-display text-[5.2rem] leading-[0.8] font-[330] desk:text-[9rem] flat:text-[3rem]`,children:`L’Établi`}),$.jsx(`div`,{className:`grid items-end justify-items-start *:[grid-area:1/1]`,"data-unread":o,children:$.jsx(_Q,{...m})}),$.jsx(`div`,{className:`flex flex-wrap gap-3 flat:gap-2`,"data-unread":o,children:$.jsx(vQ,{...m})}),$.jsxs(`div`,{className:`flex min-h-11 flex-wrap items-center gap-x-4 text-[0.9rem] text-ash`,children:[$.jsx(`p`,{className:`w-full`,role:`status`,children:i===void 0?$.jsx(gQ,{loaded:r,children:a===``?h:a}):fQ[i]}),$.jsx(wZ,{}),!p&&$.jsx(`button`,{type:`button`,className:`min-h-11 content-center text-[0.9rem] text-enamel underline underline-offset-4`,disabled:!f,onClick:()=>e.takeIn(),children:`Décottage`}),c.length+l.length>0&&$.jsx(`button`,{type:`button`,className:`min-h-11 content-center text-[0.9rem] text-enamel underline underline-offset-4`,onClick:()=>e.openNotebook(),children:`Le carnet`})]})]})]})},notebook:function({atelier:e,scene:t}){let{run:n,shelf:r,entries:i}=t.notebook;return $.jsxs($.Fragment,{children:[$.jsx(TX,{atelier:e,scene:t,title:`Le carnet`,done:0}),$.jsx(`div`,{className:`pointer-events-none [grid-area:show]`,ref:e.leaveRoom}),$.jsx(`main`,{className:`sheet min-h-0 overflow-y-auto px-5 pb-5`,"data-control":!0,children:$.jsxs(`ul`,{children:[n&&$.jsx(`li`,{children:$.jsx(SQ,{run:n,onTake:()=>e.resume()})}),r.map(t=>$.jsx(`li`,{children:$.jsx(SQ,{run:t,onTake:()=>e.takeBack(t.serial)})},t.serial)),i.toReversed().map(n=>$.jsx(`li`,{children:$.jsx(CQ,{entry:n,isBest:_q(t.notebook,cq(n))===n,onShow:()=>e.showBulletin(n)})},n.serial))]})})]})},bench:function({atelier:e,scene:t}){let{run:n}=t.notebook,r=n&&nD(n);if(n===void 0||r===void 0)return null;let{targets:i=[],gauge:a,slider:o,moment:s,confirm:c,other:l}=t.cues,{attach:u}=e.overlay,[d]=rD(n);return $.jsxs($.Fragment,{children:[$.jsx(`div`,{className:`veil`}),$.jsx(`div`,{className:`loupe`,"data-on":t.cues.loupe&&``}),$.jsx(yZ,{atelier:e,scene:t,step:r,run:n}),$.jsxs(`main`,{className:`contents`,children:[$.jsx(vZ,{run:n,step:r,scene:t,gesture:d}),$.jsx(`div`,{className:`pointer-events-none [grid-area:window]`,"data-free":!0,ref:e.leaveRoom}),$.jsx(hZ,{moment:s,explains:t.settings.why}),i.map(({id:e,label:t})=>$.jsx(`button`,{type:`button`,className:`pinned rounded-full`,"data-target":e,"aria-label":t,tabIndex:-1,ref:t=>u(e,t)},e)),a&&t.settings.marks&&$.jsx(bX,{gauge:a,attach:u},d?.id),$.jsx(`span`,{className:`guide`,ref:e=>u(`guide`,e),"aria-hidden":`true`}),$.jsx(`span`,{className:`echo`,ref:e=>u(`echo`,e),"aria-hidden":`true`}),$.jsx(`p`,{className:`sr-only`,role:`status`,children:t.whisper}),o&&$.jsx(`div`,{className:`timing pointer-events-none relative px-5 pt-2 [grid-area:window] desk:pt-8`,"aria-hidden":`true`,children:$.jsxs(`div`,{className:`shadow-2xl`,children:[$.jsx(fZ,{className:`h-[min(6rem,13svh)] desk:h-32 flat:h-24`,attach:u}),$.jsx(`p`,{className:`rounded-b-[2px] bg-slate px-3 py-1.5 text-[0.95rem] tabular-nums`,children:TD(o.text)})]})}),$.jsxs(`div`,{className:`relative [grid-area:dock]`,children:[$.jsx(mZ,{items:t.tray,attach:u,names:t.settings.names,marks:t.settings.marks,focus:t.byKeyboard}),(o!==void 0||c!==void 0)&&$.jsxs(`div`,{className:`pointer-events-none absolute inset-0 flex flex-col items-center justify-end gap-3 px-5 pb-4 *:pointer-events-auto`,"data-control":!0,children:[o&&$.jsx(dZ,{slider:o,focus:t.byKeyboard,onSlide:t=>e.slide(t),onEnter:()=>e.confirm()},o.label),c&&$.jsx(yX,{look:`main`,"data-confirm":!0,onClick:()=>e.confirm(),children:c},`${r.id} ${c}`),l&&$.jsx(yX,{look:`other`,"data-other":!0,onClick:()=>e.decline(),children:l})]})]})]})]})},verdict:function({atelier:e,scene:t}){let{run:n}=t.notebook;if(n===void 0)return null;let{told:r,phase:i}=t.cues.day??{told:[],phase:`over`};if(i===`hours`||i===`hush`)return $.jsx(u$,{atelier:e,told:r});let a=rE(n);return i===`figure`?$.jsx(f$,{notebook:t.notebook,run:n,reading:a}):$.jsx(h$,{atelier:e,scene:t,run:n,reading:a})},bulletin:function({atelier:e,scene:t}){let{bulletin:n}=t;return $.jsxs($.Fragment,{children:[$.jsx(TX,{atelier:e,scene:t,title:n?`Montre n° ${n.entry.serial}`:``,done:1}),$.jsx(`div`,{className:`pointer-events-none [grid-area:show]`,ref:e.leaveRoom}),$.jsxs(`main`,{className:`sheet flex min-h-0 flex-col gap-4 px-5 pt-4 pb-5 flat:flex-row flat:items-center flat:gap-5 flat:py-3`,"data-control":!0,children:[$.jsx(`div`,{className:`[container-type:size] flex min-h-0 flex-1 items-center justify-center flat:aspect-4/5 flat:h-full flat:flex-none`,children:n&&$.jsx(TZ,{atelier:e,bulletin:n})}),n&&$.jsx(tQ,{atelier:e,scene:t,entry:n.entry})]})]})},repair:function({atelier:e,scene:t}){let{repair:n,cues:r}=t,{listening:i}=r;return n===void 0||i===void 0?null:$.jsxs($.Fragment,{children:[$.jsx(`div`,{className:`veil`}),$.jsx(TX,{atelier:e,scene:t,title:`Décottage n° ${n.number}`,done:0}),$.jsx(`div`,{className:`records flex flex-col gap-1.5 px-5 pt-3 pb-5 outline-none [grid-area:paper] desk:gap-[min(1.25rem,2dvh)] desk:pt-[min(2rem,3dvh)] desk:pb-0 desk:pl-10 flat:gap-1 flat:pt-2 flat:pb-0`,role:`group`,"aria-label":`Ce que l’appareil entend`,tabIndex:-1,ref:bZ,"data-control":!0,children:wV.map(t=>$.jsx(r$,{atelier:e,position:t,heard:i},t))}),$.jsx(i$,{atelier:e,isMended:n.mendedIn!==void 0}),$.jsx(a$,{atelier:e,repair:n,heard:i}),$.jsx(`main`,{className:`sheet flex min-h-0 flex-col items-start gap-3 px-5 pt-6 pb-5 desk:gap-[min(1.5rem,2.2dvh)] desk:pt-[min(2.5rem,3.2dvh)] desk:pl-10 flat:gap-2 flat:pt-2 flat:pb-3`,"data-control":!0,children:n.mendedIn===void 0?$.jsx(s$,{atelier:e,repair:n,heard:i}):$.jsx(c$,{atelier:e,scene:t,repair:n})})]})}};function _$({cv:e}){let[t]=n.useState(()=>new aX),r=n.useSyncExternalStore(t.subscribe,t.snapshot,()=>tX),i=n.useRef(null),a=n.useRef(null);n.useEffect(()=>{if(i.current!==null&&a.current!==null)return t.mount(i.current,a.current)},[t]);let o=g$[r.screen];return $.jsxs(`div`,{className:`surface`,"data-screen":r.screen,"data-brief":r.settings.why?void 0:``,"data-live":r.loaded===1&&r.failure===void 0?``:void 0,"data-moment":r.cues.moment&&``,"data-day":r.screen===`verdict`?r.cues.day?.phase:void 0,ref:i,children:[$.jsx(`canvas`,{className:`watch`,ref:a,"aria-hidden":`true`}),$.jsx(CZ,{value:e,children:$.jsx(o,{atelier:t,scene:r})}),r.screen===`door`&&$.jsx(`div`,{className:`absolute top-[calc(env(safe-area-inset-top)+0.75rem)] right-5`,children:$.jsx(wX,{atelier:t,scene:r})}),r.blind&&$.jsx(xZ,{})]})}export{_$ as default};