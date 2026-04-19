//USING THIS MINIFY/ENCRYPTOR https://www.hightools.net/javascript-encrypter.php
//Make sure to have exceptions for these variables
//width, height, color, setAttribute,gameSquare6,gameSquare7,gameSquare8,gameSquare9,gameSquare10, gameSquare11, now, enemy, true,getLeague,saveScore

//wdth+height of screen
		var getLeague=function(){
		   fetch("/api/alvax/getAll", {
		      method: 'GET',
		      headers: {
		         'Accept': 'application/json',
		         'Content-Type': 'application/json'
		      }
		      
		   })
		  .then((response) => response.json())
		  .then((data) => {
		    makeGrid(data,"grid-Container","grid-item","gridNumber");
		  })
		  .catch((error) => {
		    console.error('Error:', error);
		  }); 
		};
		var saveScore=function(name,score){
		   fetch("/api/alvax/post", {
		      method: 'POST',
		      headers: {
		         'Accept': 'application/json',
		         'Content-Type': 'application/json'
		      },
		      body:JSON.stringify({
		         "name":name ,
		         "score":score
		      })
		      
		   })
		  .then((response) => response.json())
		  .then((data) => {	
		  		getLeague();  
		  })
		  .catch((error) => {
		    console.error('Error:', error);
		  }); 

		};


		var height = window.innerHeight;
		var width = window.innerWidth;
		//
		//function for making random ints
		function randomInteger(min, max) {
  				return Math.floor(Math.random() * (max - min + 1)) + min;
		}
		//
		//function for removing bullets from array
		function DisposeHiddenBullets(alist){
			for(var i=alist.length-1;i>=0;i--){
				var listEl=document.getElementById(alist[i].bulletId);
				if(listEl.style.display==="none"){
					listEl.remove();
					alist.splice(i,1);
				}
			}
		}
		//
		//function for removing things from array
		function DisposeHiddenEnemies(alist){
			for(var i=alist.length-1;i>=0;i--){
				var listEl=document.getElementById(alist[i].enemyId);
				if(listEl.style.display==="none"){
					listEl.remove();
					alist.splice(i,1);
				}
			}
		}
		var makeGrid = function(scores,containerClassName,gridClassName,idName){
			var scoreTable=document.getElementById("leaguetable");
	      		if(scoreTable!==null){
	      			document.body.removeChild(scoreTable);
	      		}

			var gridContainer = document.createElement("div");
			gridContainer.style.width=gameSquareXdi*6+"px";
			gridContainer.style.border=gameSquareXdi/8+"px";
			gridContainer.style.left=gameSquareXdi*4.5+"px";
			gridContainer.style.top=gameSquareYdi*4+"px";
			gridContainer.style.border="solid #990000";
			gridContainer.setAttribute("class",containerClassName);
			gridContainer.setAttribute("id","leaguetable");
			document.body.appendChild(gridContainer);
			for(i=0;i<10 && i<scores.length;i++){
				var nameCell = document.createElement("div");
				nameCell.setAttribute("class",gridClassName);
				nameCell.innerHTML=scores[i].name;
				gridContainer.appendChild(nameCell);
				var scoreCell = document.createElement("div");
				scoreCell.setAttribute("class",gridClassName);
				scoreCell.innerHTML=scores[i].score;
				gridContainer.appendChild(scoreCell);

			}
				
		};
		var enterButton = document.createElement("BUTTON");
		enterButton.onclick = function() {myFunction();};
		enterButton.style.position="absolute";
		enterButton.style.fontSize=gameSquareXdi/4+"px";
		enterButton.style.height=gameSquareYdi/2+"px";
		enterButton.style.width=gameSquareXdi*3+"px";
		enterButton.style.left="56%";
		enterButton.innerHTML="enter";
		document.body.appendChild(enterButton);
		enterButton.style.display="none";
		var nameText=document.createElement("div");
		nameText.style.position="absolute";
		nameText.style.left="35%";
		nameText.innerHTML="Name:";
		document.body.appendChild(nameText);
		var scoreName = document.createElement("INPUT");
		scoreName.setAttribute("type", "text");
		scoreName.setAttribute("value", "Put name here:");
		scoreName.setAttribute("id","leaderboardText");
		scoreName.setAttribute("value","");
		scoreName.style.height=gameSquareYdi/2+"px";
		scoreName.style.width=gameSquareXdi*3+"px";
		scoreName.style.left="40%";
		scoreName.style.position="absolute";
		document.body.appendChild(scoreName);
		function myFunction() {
			var lbName = document.getElementById("leaderboardText").value;
		    if(lbName!=="Put name here"){
		    	saveScore(lbName,enemyRound);
		    }
		    enterButton.style.display="none";
		    nameText.style.display="none";
		    scoreName.style.display="none";
	    }
		//
		//making of map
		//making map
			//variables
			var gameSquareXdi=Math.floor(width/15*10)/10;
			var gameSquareYdi=Math.floor(height/9*10)/10;
			var gameSquareX=0;
			var gameSquareY=0;
			var squareId=1;
			var gameSquares=[];
			//
			//for loop to make map
			for(var i=0;i<9;i++){
				for(var x=0;x<15;x++){
					var aSquare = document.createElement("button");
					gameSquares.push(aSquare);
					aSquare.style.position="absolute";
					aSquare.style.left=gameSquareX+"px";
					aSquare.style.top=gameSquareY+"px";
					aSquare.style.height=gameSquareYdi+"px";
					aSquare.style.width=gameSquareXdi+"px";
					aSquare.style.border="0.1px solid";
					aSquare.style.borderColor="##4d4d4d";
					aSquare.setAttribute("id","gameSquare"+squareId);
					aSquare.setAttribute("class","aGameSquare");
					if(i>1&&i>1&&x>0&&i<8){
						if(i%2==1){
							aSquare.style.background="darkgreen";
						}
						else if(i%2==0){
							aSquare.style.background="green";
						}
						aSquare.setAttribute("class","battleGround");
					}
					if(i==0&&x>0&&x<15||i==1&&x>0&&x<15){
						aSquare.style.background="rgb(128, 64, 0)";
						aSquare.setAttribute("class","towers");
					}
					else if(x==0||i==8){
						aSquare.style.background="rgb(128, 64, 0)";
					}
					document.body.appendChild(aSquare);
					gameSquareX+=gameSquareXdi;
					squareId+=1;
				}
				gameSquareY+=gameSquareYdi;
				gameSquareX=0;
			}
			// resetting the variables
			gameSquareXdi=Math.floor(width/15*10)/10;
			gameSquareYdi=Math.floor(height/9*10)/10;
			//
			var onclick_evt=function(evt){
				if(towerHolder===null){
					return;
				}
				if(towerHolder==="towerRemover"){
					return;
				}
				if(Killcoins-towerHolder.cost<0){
					unselectButtons();
					return;
				}
				var allOccupied=document.getElementsByClassName("OCCUPIED");
				for(var i=0;i<allOccupied.length;i++){
					if(evt.target===allOccupied[i]){
						return;
					}
				}
				var placedWhat={
					what:towerHolder.name
				};
				amplitude.getInstance().logEvent("ALVAX_CLICK_PLACE",placedWhat);
				createTower(evt.target,towerHolder);
				Killcoins-=towerHolder.cost;
				towerHolder=null;
				unselectButtons();
			};
			//giving battleground buttons ID's
			var battleGroundButtons=document.getElementsByClassName("battleGround");
			for(var i=0;i<battleGroundButtons.length;i++){
				battleGroundButtons[i].setAttribute("id","bgButton"+i);
				var temp=document.getElementById("bgButton"+i);
				temp.onclick = onclick_evt;
			}
			//
		//
		//
		//towers
		// obj function for placing towers on battle ground
			//variables
			var towerCount = 0;
			var towers = [];
			var bulletIntervals=[];
			//
			// function for placeing tower
			var createTower = function(towerTile,whichTower){
				var aTower = new TowerObj(towerTile,whichTower);
				towers.push(aTower);
			};
			//
		class TowerObj {

      		towerId;
			towerHealth;
			towerTile;
			constructor(towerTile,whichTower)	{
				this.towerId="tower"+towerCount;
				this.towerHealth=whichTower.health;
				this.towerTile=towerTile;
				this.enemiesThatHit=[];
				this.whichTower=whichTower;
				this.bulletFreq=whichTower.bulletFreq;
				this.towerCost=whichTower.cost;
				var aTower=document.createElement("img");
				aTower.src=whichTower.img;
				var ttTop=(parseFloat(towerTile.style.top)+gameSquareYdi/3)+"px";
				var ttLeft=(parseFloat(towerTile.style.left)+gameSquareXdi/3)+"px";
				towerTile.setAttribute("class","OCCUPIED");
				aTower.setAttribute("id",this.towerId);
				aTower.style.position="absolute";
				aTower.style.width=(Math.floor(gameSquareXdi)/3)*1.5+"px";
				aTower.style.height=(Math.floor(gameSquareYdi)/3)*1.5+"px";
				aTower.style.top=ttTop;
				aTower.style.left=ttLeft;
				document.body.appendChild(aTower);
				createBullet(aTower,whichTower);
				this.bulletInterval=setInterval( 
          function() {
          	createBullet(aTower,whichTower);
          }
          , whichTower.bulletFreq);
				bulletIntervals.push(this.bulletInterval);
				aTower.onclick=removeTower_evt;
				towerCount++;
			}
			hit(attacker){
				var aTower= document.getElementById(this.towerId);
				this.towerHealth--;
				if(this.towerHealth===0){
					for(var i=0;i<this.enemiesThatHit.length;i++){
						unpauseEnemy(this.enemiesThatHit[i]);
					}
					aTower.style.display="none";
					this.towerTile.classList.remove("OCCUPIED");
					this.towerTile.setAttribute("class","battleGround");
					clearInterval(this.bulletInterval);
				}
			}
			hide(){
				var aTower = document.getElementById(this.towerId);
				this.towerTile.classList.remove("OCCUPIED");
				this.towerTile.setAttribute("class","battleGround");
				clearInterval(this.bulletInterval);
				aTower.style.display="none";
			}
			remove(){
				var aTower= document.getElementById(this.towerId);
				clearInterval(this.bulletInterval);
				aTower.style.display="none";
				Killcoins-=250;
				Killcoins+=this.towerCost/2;
				this.towerTile.classList.remove("OCCUPIED");
				this.towerTile.setAttribute("class","battleGround");
			}
			unpause(){
				var aTower=document.getElementById(this.towerId);
				var restartIntervalObj={
					bulletSpeed:this.whichTower.bulletSpeed,
					bulletFreq:this.bulletFreq,
					bulletDmg:this.whichTower.bulletDmg,
					bulletImg:this.whichTower.bulletImg
				};
				this.bulletInterval=setInterval( 
		        function() {
		          	createBullet(aTower,restartIntervalObj);
		        }
		        , this.bulletFreq);
					bulletIntervals.push(this.bulletInterval);
			}
		}
		//
		var removeTower_evt=function(evt){
			if(towerHolder===null){
				return;
			}
			if(towerHolder==="towerRemover"){
				if(Killcoins<250){
					return;
				}
				for(var y=0;y<towers.length;y++){
					var towerIdFromArr = towers[y].towerId;
					var towerIdFromColDetect = evt.target.id;
					if(towerIdFromArr===towerIdFromColDetect){
						clearInterval(towers[y].bulletInterval)
						towers[y].remove();
					}
				}
				var removeWhat={
					what:towers[towers.length-1].whichTower.name
				};
				amplitude.getInstance().logEvent("ALVAX_CLICK_REMOVE",removeWhat);
			}
		};
		//Make the tower toolbox at the top
			var rifleMan=document.createElement("img");
			rifleMan.src='./images/pixil-frame-0.png';
			rifleMan.setAttribute("class","defence");
			rifleMan.style.position="absolute";
			rifleMan.style.width=(Math.floor(gameSquareXdi)/3.5)+"px";
			rifleMan.style.height=(Math.floor(gameSquareYdi)/3)+"px";
			rifleMan.style.top=gameSquareYdi/2.65+"px";
			rifleMan.style.left=5*gameSquareXdi+gameSquareXdi/2.65+"px";
			document.body.appendChild(rifleMan);
			var gameSquare6=document.getElementById("gameSquare6");
			//
			//triangle tower
			var sniperMan=document.createElement("img");
			sniperMan.src='./images/sniper.png';
			sniperMan.setAttribute("class","defence");
			sniperMan.style.position="absolute";
			sniperMan.style.width=(Math.floor(gameSquareXdi)/3.5)+"px";
			sniperMan.style.height=(Math.floor(gameSquareYdi)/3)+"px";
			sniperMan.style.top=gameSquareYdi/2.65+"px";
			sniperMan.style.left=6*gameSquareXdi+gameSquareXdi/2.65+"px";
			document.body.appendChild(sniperMan);
			var gameSquare7=document.getElementById("gameSquare7");
			//
			//pentagon tower
			var mine=document.createElement("img");
			mine.src='./images/mine.png';
			mine.setAttribute("class","defence");
			mine.style.position="absolute";
			mine.style.width=(Math.floor(gameSquareXdi)/3.5)+"px";
			mine.style.height=(Math.floor(gameSquareYdi)/3)+"px";
			mine.style.top=gameSquareYdi/2.65+"px";
			mine.style.left=7*gameSquareXdi+gameSquareXdi/2.65+"px";
			document.body.appendChild(mine);
			var gameSquare8=document.getElementById("gameSquare8");
			//
			//
			var automaticGunman=document.createElement("img");
			automaticGunman.src='./images/assault rifle.png';
			automaticGunman.setAttribute("class","defence");
			automaticGunman.style.position="absolute";
			automaticGunman.style.width=(Math.floor(gameSquareXdi)/3.5)+"px";
			automaticGunman.style.height=(Math.floor(gameSquareYdi)/3)+"px";
			automaticGunman.style.top=gameSquareYdi/2.65+"px";
			automaticGunman.style.left=8*gameSquareXdi+gameSquareXdi/2.65+"px";
			document.body.appendChild(automaticGunman);
			var gameSquare9=document.getElementById("gameSquare9");
			//
			//hexagon tower
			var machineGunner=document.createElement("img");
			machineGunner.src='./images/machinegunner.png';
			machineGunner.setAttribute("class","defence");
			machineGunner.style.position="absolute";
			machineGunner.style.width=(Math.floor(gameSquareXdi)/3.5)+"px";
			machineGunner.style.height=(Math.floor(gameSquareYdi)/3)+"px";
			machineGunner.style.top=gameSquareYdi/2.65+"px";
			machineGunner.style.left=9*gameSquareXdi+gameSquareXdi/2.65+"px";
			document.body.appendChild(machineGunner);
			var gameSquare10=document.getElementById("gameSquare10");
			//
			//
			var artilleryCannon=document.createElement("img");
			artilleryCannon.src='./images/artillery cannon.png';
			artilleryCannon.setAttribute("class","defence");
			artilleryCannon.style.position="absolute";
			artilleryCannon.style.width=(Math.floor(gameSquareXdi)/3.5)+"px";
			artilleryCannon.style.height=(Math.floor(gameSquareYdi)/3)+"px";
			artilleryCannon.style.top=gameSquareYdi/2.65+"px";
			artilleryCannon.style.left=10*gameSquareXdi+gameSquareXdi/2.65+"px";
			document.body.appendChild(artilleryCannon);
			var gameSquare11=document.getElementById("gameSquare11");
			//
			var trashCan=document.createElement("img");
			trashCan.src='./images/trashCan.png';
			trashCan.setAttribute("class","defence");
			trashCan.style.position="absolute";
			trashCan.style.width=(Math.floor(gameSquareXdi)/3.5)+"px";
			trashCan.style.height=(Math.floor(gameSquareYdi)/3)+"px";
			trashCan.style.top=gameSquareYdi/2.65+"px";
			trashCan.style.left=11*gameSquareXdi+gameSquareXdi/2.65+"px";
			document.body.appendChild(trashCan);
			var gameSquare12=document.getElementById("gameSquare12");
		//
		// object for tower info
			//cube obj
			var rifleManObj={
				name:'rifleManObj',
				cost:40,
				img:'./images/pixil-frame-0.png',
				health:15,
				bulletSpeed:Math.floor(width/220*2),
				bulletFreq:1500,
				bulletDmg:1,
				bulletImg:'./images/bullets.png'
			};
			//
			//triangle obj
			var sniperManObj={
				name:'sniperManObj',
				cost:100,
				img:'./images/sniper.png',
				health:12,
				bulletSpeed:Math.floor(width/100*2),
				bulletFreq:3000,
				bulletDmg:4,
				bulletImg:'./images/bullets.png'
			};
			//
			//automatic obj
			var automaticGunmanObj={
				name:'automaticGunmanObj',
				cost:220,
				img:'./images/assault rifle.png',
				health:25,
				bulletSpeed:Math.floor(width/220*2),
				bulletFreq:800,
				bulletDmg:2,
				bulletImg:'./images/bullets.png'
			};
			//
			//pentagon obj
			var mineObj={
				name:'mineObj',
				cost:180,
				img:'./images/mine.png',
				health:1,
				bulletSpeed:0,
				bulletFreq:2000,
				bulletDmg:2,
				bulletImg:"./images/transparent picture.png"
			};
			//
			//hexagon obj
			var machineGunnerObj={
				name:'machineGunnerObj',
				cost:460,
				img:'./images/machinegunner.png',
				health:40,
				bulletSpeed:Math.floor(width/260*2),
				bulletFreq:450,
				bulletDmg:3,
				bulletImg:'./images/bullets.png'
			};
			//
			//
			var artilleryCannonObj={
				name:'artilleryCannonObj',
				cost:80,
				img:'./images/artillery cannon.png',
				health:450,
				bulletSpeed:Math.floor(width/150*2),
				bulletFreq:6000,
				bulletDmg:15,
				bulletImg:'./images/artillery shell.png'
			};
			//
			
		//
		//click tower buttons
			//array for holding towers when button is clicked
			var towerHolder = null;
			var selectedTower={
				tower:null
			};
			//all tower buttons
			var allTowerButtons=document.getElementsByClassName("towers");
				//function to "unselect" all buttons
				var unselectButtons = function(){
					for(var i=0;i<allTowerButtons.length;i++){
						allTowerButtons[i].style.background="rgb(128, 64, 0)";
					}
				};
				//
			//click rifle man button or rifle man
			gameSquare6.onclick=function(){
				unselectButtons();
				selectedTower.tower=rifleManObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare6.style.background="rgb(190, 100, 30)";
				towerHolder=rifleManObj;
			};
			rifleMan.onclick=function(){
				unselectButtons();
				selectedTower.tower=rifleManObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare6.style.background="rgb(190, 100, 30)";
				towerHolder=rifleManObj;
			};
			//
			//click sniper man button or sniper man
			gameSquare7.onclick=function(){
				unselectButtons();
				selectedTower.tower=sniperManObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare7.style.background="rgb(190, 100, 30)";
				towerHolder=sniperManObj;
			};
			sniperMan.onclick=function(){
				unselectButtons();
				selectedTower.tower=sniperManObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare7.style.background="rgb(190, 100, 30)";
				towerHolder=sniperManObj;
			};
			//
			//click on mine button or mine
			gameSquare8.onclick=function(){
				unselectButtons();
				selectedTower.tower=mineObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare8.style.background="rgb(190, 100, 30)";
				towerHolder=mineObj;
			};
			mine.onclick=function(){
				unselectButtons();
				selectedTower.tower=mineObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare8.style.background="rgb(190, 100, 30)";
				towerHolder=mineObj;
			};
			//
			//click automatic gunamn button or automatic gunman
			gameSquare9.onclick=function(){
				unselectButtons();
				selectedTower.tower=automaticGunmanObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare9.style.background="rgb(190, 100, 30)";
				towerHolder=automaticGunmanObj;
			};
			automaticGunman.onclick=function(){
				unselectButtons();
				selectedTower.tower=automaticGunmanObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare9.style.background="rgb(190, 100, 30)";
				towerHolder=automaticGunmanObj;
			};
			//
			//click on machines gun button or machine gun
			gameSquare10.onclick=function(){
				unselectButtons();
				selectedTower.tower=machineGunnerObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare10.style.background="rgb(190, 100, 30)";
				towerHolder=machineGunnerObj;
			};
			machineGunner.onclick=function(){
				unselectButtons();
				selectedTower.tower=machineGunnerObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare10.style.background="rgb(190, 100, 30)";
				towerHolder=machineGunnerObj;
			};
			//
			//click on artillery button or artillery
			gameSquare11.onclick=function(){
				unselectButtons();
				selectedTower.tower=artilleryCannonObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare11.style.background="rgb(190, 100, 30)";
				towerHolder=artilleryCannonObj;
			};
			artilleryCannon.onclick=function(){
				unselectButtons();
				selectedTower.tower=artilleryCannonObj;
				amplitude.getInstance().logEvent("ALVAX_SELECT_TOWER",selectedTower);
				gameSquare11.style.background="rgb(190, 100, 30)";
				towerHolder=artilleryCannonObj;
			};
			gameSquare12.onclick=function(){
				unselectButtons();
				amplitude.getInstance().logEvent("ALVAX_SELECT_REMOVE");
				gameSquare12.style.background="rgb(190,100,30)";
				towerHolder="towerRemover";
			};
			trashCan.onclick=function(){
				unselectButtons();
				amplitude.getInstance().logEvent("ALVAX_SELECT_REMOVE");
				gameSquare12.style.background="rgb(190,100,30)";
				towerHolder="towerRemover";
			};
			//
		//
		//
		//bullets
		//function for bullets
			//variables for it
			var bulletCount = 0;
			var bullets = [];
			var pauseBulletSpawn=false;
			//style.fontSize
			//obj bullet creation
			class BulletObj	{
				bulletId;
				towerType;
				bulletDamage;
				constructor(tower,type)	{
					this.bulletId="bullet"+bulletCount;
					this.towerType=type;
					this.bulletDamage=this.towerType.bulletDmg;
					var bullet=document.createElement("img");
					bullet.src=this.towerType.bulletImg;
					bullet.style.position="absolute";
					bullet.setAttribute("id",this.bulletId);
					bullet.setAttribute("class","Bullets");
					bullet.style.width=(Math.ceil(width/288))*2.5+"px";
					bullet.style.height=(Math.ceil(width/288))*2.5+"px";
					bullet.style.display="inline";
					bullet.style.left=(parseFloat(tower.style.left)+gameSquareXdi/4)+"px";
					bullet.style.top=(parseFloat(tower.style.top)+gameSquareYdi/7)+"px";
					document.body.appendChild(bullet);
					bulletCount++;
				}
				//
				//obj functions for bullet movement
				move()	{
					var abullet = document.getElementById(this.bulletId);
					abullet.style.left=(parseFloat(abullet.style.left)+this.towerType.bulletSpeed)+"px";
					if(parseFloat(abullet.style.left)>width){
						abullet.style.display="none";
					}
				}
				hide(){
				var aBullet = document.getElementById(this.bulletId);
				aBullet.style.display="none";
				}
			}
			//
			//function for bullet creation function
			var createBullet = function(tower,type){
				var aBullet = new BulletObj(tower,type);
				bullets.push(aBullet);
			};
		//
		//
		//enemies
		//function for bad guys
			//variables for it
			var enemyCount=0;
			var enemies=[];
			//
			//obj bad guy creation
			class EnemyObj{
				enemySpeed;
				enemyStop=false;
				enemyId="";
				enemyHP=0;
				color="";
				img="";
				constructor(speed,health,img){
					this.enemyStop=false;
					this.enemySpeed=speed;
					this.enemyHP=health;
					this.fullHP=health;
					this.height=gameSquareYdi/1.5;
					this.width=gameSquareXdi/2;
					this.squareBottom=randomInteger(3,8);
					this.squareTop=this.squareBottom-1;
					this.img=img;
					var enemy = document.createElement("img");
					this.enemyId="enemy"+enemyCount;
					enemy.setAttribute("id",this.enemyId);
					enemy.setAttribute("class","enemy");
					enemy.style.border="5px black";
					enemy.style.zIndex=1;
					enemy.style.position="absolute";
					enemy.style.display="inline";
					enemy.src = this.img;
					enemy.style.height=this.height+"px";
					enemy.style.width=this.width+"px";
					enemy.style.top=(randomInteger(3,8)*gameSquareYdi-gameSquareYdi*0.82)+"px";
					enemy.style.left=(width+gameSquareXdi)+"px";
					document.body.appendChild(enemy);
					enemyCount++;
				}
			//
			//bad guy obj movement
				move(){
					var aEnemy = document.getElementById(this.enemyId);
					if(parseFloat(aEnemy.style.left)<gameSquareXdi){
						changeGameState("dead");
						aEnemy.style.display="none";
						return;
					}
					if(this.enemyStop===true){
						return;
					}
					else{
					aEnemy.style.left=(parseFloat(aEnemy.style.left)-this.enemySpeed)+"px";
					}
				}
				hide(){
				var aEnemy = document.getElementById(this.enemyId);
				aEnemy.style.display="none";
			}
			//
			//when enemy is hit
				hit(bulletsDamage){
					var aEnemy = document.getElementById(this.enemyId);
					aEnemy.style.zIndex=2;
					if(this.enemyHP-bulletsDamage<=0){
						if(enemyRound>=40){
						Killcoins+=this.enemyHP;
						}
						else if(enemyRound>=18){
							Killcoins+=this.enemyHP*2;
						}
						else{
							Killcoins+=this.enemyHP*3;
						}
						aEnemy.style.display="none";
						this.enemyStop=true;
						DisposeHiddenEnemies(enemies);
						this.enemyHP-=bulletsDamage;
					}
					else{
						for(var i=0;i<bulletsDamage;i++){
						aEnemy.style.height=(parseFloat(aEnemy.style.height)-(this.height/this.fullHP)/2)+"px";
						aEnemy.style.width=(parseFloat(aEnemy.style.width)-(this.width/this.fullHP)/2)+"px";
						aEnemy.style.top=(parseFloat(aEnemy.style.top)+gameSquareYdi/(this.fullHP*5))+"px";
						}
						if(enemyRound>=40){
							var random = randomInteger(1,2);
							if(random===1){
								Killcoins+=bulletsDamage;
							}
						}
						else if(enemyRound>=18){
							Killcoins+=bulletsDamage*2;
						}
						else{
							Killcoins+=bulletsDamage*3;
						}
						this.enemyHP-=bulletsDamage;
					}
				}
			//when enemy is killing a tower
				stop(){
					var aEnemy=document.getElementById(this.enemyId);
					this.enemyStop=true;
				}
			//when the enemy is done with doing that
				unpause(){
					var aEnemy=document.getElementById(this.enemyId);
					this.enemyStop=false;
				}
			}
			//function for unpausing enemy
			var unpauseEnemy = function(enemy){
				enemy.unpause();
			};
			//
			// function for enemy creation
			var createEnemy = function(which){
				var aEnemy = which;
				enemies.push(aEnemy);
			};
			//
		//
		//class for enemy info
			//
			//
			class SoldierMan extends EnemyObj{
				constructor(){
					super((Math.floor((width*10)/775*1.5))/10,3,"./images/soldier man.png");
				}
			}
			//fast
			class CavalryMan extends EnemyObj{
				constructor(){
					super((Math.floor((width*10)/400*1.5))/10,2,"./images/cavalry man.png");
				}
			}
			//
			//slow
			class MachineGunMan extends EnemyObj{
				constructor(){
					super((Math.floor((width*10)/1309*1.5))/10,20,"./images/machine gun enemy.png");
				}
			}
			//
			//buff
			class ChlorineGas extends EnemyObj{
				constructor(){
					super((Math.floor((width*10)/550*1.5))/10,14,"./images/chlorine gas.png");
				}
			}
			//
			//light
			class MiliCar extends EnemyObj{
				constructor(){
					super((Math.floor((width*10)/180*1.5))/10,10,"./images/mili car.png");
				}
			}
			//
			//boss 1
			class Zeppelins extends EnemyObj{
				constructor(){
					super((Math.floor((width*10)/960*1.5))/10,60,"./images/zeppelin.png");
				}
			}
			//boss
			class Tanks extends EnemyObj{
				constructor(){
					super((Math.floor((width*10)/330*1.5))/10,25,"./images/tank.png");
				}
			}
		//function for wait and spawn of enemy
			var enemySpawn = function(){
				for(var i=0;i<enemies.length;i++){
					return;
				}
				enemyRound++;
				EnemySwitchFunc(enemyRound);
			};
		//
		//switch statement for enemy creation/levels
			var enemyRound = 0;
			var EnemySwitchFunc = function(whichRound){
				switch(whichRound){
					case 0:
						return;
					case 1:
					case 2:
					case 3:
					case 4:
						for(var i=0;i<whichRound;i++){
							createEnemy(new BayonetMan());
						}
						return;
					case 5:
					case 6:
					case 7:
						for(var i=0;i<whichRound-4;i++){
							createEnemy(new SoldierMan());
						}
						return;
					case 8:
					case 9:
						for(var i=0;i<whichRound-6;i++){
							createEnemy(new CavalryMan());
						}
						return;
					case 10:
						createEnemy(new BayonetMan());
						createEnemy(new SoldierMan());
						createEnemy(new CavalryMan());
						createEnemy(new CavalryMan());
						return;
					case 11:
						for(var i=0;i<3;i++){
							createEnemy(new BayonetMan());
							createEnemy(new SoldierMan());
							createEnemy(new CavalryMan());
						}
						return;
					case 12:
						for(var i=0;i<6;i++){
							createEnemy(new CavalryMan());
						}
						for(var i=0;i<3;i++){
							createEnemy(new BayonetMan());
							createEnemy(new SoldierMan());
						}
						return;
					case 13:
						createEnemy(new MachineGunMan());
						return;
					case 14:
						for(var i=0;i<6;i++){
							createEnemy(new CavalryMan());
						}
						for(var i=0;i<2;i++){
							createEnemy(new SoldierMan());
						}
						createEnemy(new MachineGunMan());
						return;
					case 15:
						for(var i=0;i<4;i++){
							createEnemy(new CavalryMan());
							createEnemy(new SoldierMan());
						}
						createEnemy(new MachineGunMan());
						createEnemy(new MachineGunMan());
						return;
					case 16:
						for(var i=0;i<5;i++){
							createEnemy(new MachineGunMan());
						}
						return;
					case 17:
						for(var i=0;i<2;i++){
							createEnemy(new CavalryMan());
						}
						for(var i=0;i<3;i++){
							createEnemy(new MachineGunMan());
						}
						createEnemy(new ChlorineGas());
						return;
					case 18:
						for(var i=0;i<12;i++){
							createEnemy(new CavalryMan());
						}
						return;
					case 19:
						for(var i=0;i<10;i++){
							createEnemy(new SoldierMan());
						}
						return;
					case 20:
						for(var i=0;i<2;i++){
							createEnemy(new MachineGunMan());
							createEnemy(new ChlorineGas());
						}
						for(var i=0;i<5;i++){
							createEnemy(new CavalryMan());
						}
						return;
					case 21:
						for(var i=0;i<4;i++){
							createEnemy(new SoldierMan());
						}
						for(var i=0;i<3;i++){
						createEnemy(new ChlorineGas());
						}
						return;
					case 22:
						for(var i=0;i<3;i++){
							createEnemy(new ChlorineGas());
							createEnemy(new MachineGunMan());
						}
						createEnemy(new MachineGunMan());
						return;
					case 23:
						for(var i=0;i<4;i++){
							createEnemy(new CavalryMan());
							createEnemy(new BayonetMan());
						}
						for(var i=0;i<2;i++){
							createEnemy(new MachineGunMan());
							createEnemy(new ChlorineGas());
						}
						createEnemy(new ChlorineGas());
						return;
					case 24:
						for(var i=0;i<3;i++){
							createEnemy(new ChlorineGas());
						}
						createEnemy(new MiliCar());
						return;
					case 25:
						for(var i=0;i<5;i++){
							createEnemy(new MachineGunMan());
						}
						createEnemy(new MiliCar());
						createEnemy(new MiliCar());
						return;
					case 26:
						for(var i=0;i<4;i++){
							createEnemy(new ChlorineGas());
						}
						for(var i=0;i<5;i++){
							createEnemy(new CavalryMan());
						}
						createEnemy(new MiliCar());
						createEnemy(new MiliCar());
						return;
					case 27:
						for(var i=0;i<4;i++){
							createEnemy(new MiliCar());
						}
						createEnemy(new MachineGunMan());
						createEnemy(new MachineGunMan());
						return;
					case 28:
						for(var i=0;i<8;i++){
							createEnemy(new SoldierMan());
						}
						for(var i=0;i<3;i++){
							createEnemy(new MiliCar());
						}
						return;
					case 29:
						for(var i=0;i<3;i++){
							createEnemy(new BayonetMan());
							createEnemy(new SoldierMan());
							createEnemy(new CavalryMan());
							createEnemy(new MachineGunMan());
							createEnemy(new ChlorineGas());
							createEnemy(new MiliCar());
						}
						createEnemy(new MiliCar());
						return;
					case 30:
						for(var i=0;i<18;i++){
							createEnemy(new CavalryMan());
						}
						for(var i=0;i<8;i++){
							createEnemy(new ChlorineGas());
						}
						for(var i=0;i<4;i++){
							createEnemy(new MiliCar());
						}
						return;
					case 31:
						for(var i=0;i<6;i++){
							createEnemy(new MiliCar());
						}
						for(var i=0;i<10;i++){
							createEnemy(new MachineGunMan());
						}
						return;
					case 32:
						for(var i=0;i<8;i++){
							createEnemy(new MiliCar());
						}
					case 33:
						for(var i=0;i<20;i++){
							createEnemy(new BayonetMan());
						}
						for(var i=0;i<16;i++){
							createEnemy(new CavalryMan());
						}
						return;
					case 34:
						for(var i=0;i<20;i++){
							createEnemy(new MachineGunMan());
						}
						return;
					case 35:
						createEnemy(new Zeppelins());
						return;
					case 36:
						for(var i=0;i<6;i++){
							createEnemy(new MiliCar());
						}
						createEnemy(new Zeppelins());
						return;
					case 37:
						for(var i=0;i<14;i++){
							createEnemy(new CavalryMan());
						}
						for(var i=0;i<8;i++){
							createEnemy(new ChlorineGas());
						}
						for(var i=0;i<4;i++){
							createEnemy(new MiliCar());
						}
						for(var i=0;i<2;i++){
							createEnemy(new Zeppelins());
						}
						return;
					case 38:
						for(var i=0;i<14;i++){
							createEnemy(new SoldierMan());
						}
						for(var i=0;i<8;i++){
							createEnemy(new MachineGunMan());
						}
						for(var i=0;i<3;i++){
							createEnemy(new Zeppelins());
						}
						return;
					case 39:
						for(var i=0;i<4;i++){
							createEnemy(new Zeppelins());
						}
						return;
					case 40:
						for(var i=0;i<6;i++){
						createEnemy(new MachineGunMan());
						createEnemy(new MiliCar());
						}
						return;
					case 41:
						for(var i=0;i<14;i++){
							createEnemy(new MiliCar());
						}
						return;
					case 42:
						createEnemy(new Tanks());
						return;
					case 43:
						createEnemy(new Tanks());
						createEnemy(new Zeppelins());
						createEnemy(new Zeppelins());
						return;
					default:
						for(var i=0;i<14+enemyRound-44;i++){
							var randChoice = randomInteger(1,8);
							freeplaySwitch(randChoice);
						}
				}
			};
			var enemyInterval = setInterval(enemySpawn,200);
			//function for random choice after you beat the game
			var freeplaySwitch = function(variable){
				switch(variable){
					case 1:
						createEnemy(new ChlorineGas());
						return;
					case 4:
						createEnemy(new MachineGunMan());
						return;
					case 5:
						createEnemy(new ChlorineGas());
						return;
					case 6:
						createEnemy(new MiliCar());
						return;
					case 7:
						createEnemy(new Zeppelins());
						return;
					case 8:
						createEnemy(new Tanks());
						return;
				}
			};
			//
		//
		//
		//hit detection
		//tower x enemy
		var enemyHitTower = function(){
			for(var i=0;i<enemies.length;i++){
				var aEnemy = document.getElementById(enemies[i].enemyId);
				enemies[i].enemyStop=false;
				if(aEnemy.style.display==="none"){
				}
				else{
					var enemyx = parseFloat(aEnemy.style.left);
					var enemyx2 = enemyx+parseFloat(aEnemy.style.width);
					var enemyy = parseFloat(aEnemy.style.top);
					var enemyy2 = enemyy+parseFloat(aEnemy.style.height);
					for(var x=0;x<towers.length;x++){
						var aTower = document.getElementById("tower"+x);
						if(aTower.style.display==="none"){
						}
						else{
							var towerx = parseFloat(aTower.style.left);
							var towerx2 = towerx+parseFloat(aTower.style.width);
							var towery = parseFloat(aTower.style.top);
							var towery2 = towery+parseFloat(aTower.style.height);
							if(isCollision(enemyx,enemyx2,enemyy,enemyy2,towerx,towerx2,towery,towery2)){
								for(var y=0;y<enemies.length;y++){
									var enmyIdFromArr = enemies[y].enemyId;
									var enmyIdFromColDetect = aEnemy.id;
									if(enmyIdFromArr===enmyIdFromColDetect){
										enemies[y].stop();
									}
								}
								towers[x].hit(enemies[i]);
							}
						}
					}
				}
			}
		};
		//bullet x enemy collision
		var bulletHitEnemy = function(){
			for(var i=0;i<enemies.length;i++){
				var aEnemy = document.getElementById(enemies[i].enemyId);
				if(aEnemy.style.display==="none"){
				}
				else{
					var enemyx = parseFloat(aEnemy.style.left);
					var enemyx2 = enemyx+parseFloat(aEnemy.style.width);
					var enemyy = parseFloat(aEnemy.style.top);
					var enemyy2 = enemyy+parseFloat(aEnemy.style.height);
					for(var x=0;x<bullets.length;x++){
						var aBullet = document.getElementById(bullets[x].bulletId);
						if(aBullet.style.display==="none"){
						}
						else{
							var bulletx = parseFloat(aBullet.style.left);
							var bulletx2 = bulletx+parseFloat(aBullet.style.width);
							var bullety = parseFloat(aBullet.style.top);
							var bullety2 = bullety+parseFloat(aBullet.style.height);
							if(isCollision(enemyx,enemyx2,enemyy,enemyy2,bulletx,bulletx2,bullety,bullety2)){
								aBullet.style.display="none";
								for(var y=0;y<enemies.length;y++){
									var enmyIdFromArr = enemies[y].enemyId;
									var enmyIdFromColDetect = aEnemy.id;
									if(enmyIdFromArr===enmyIdFromColDetect){
										enemies[y].hit(bullets[x].bulletDamage);
									}
								}
							}
						}
					}
				}
			}
		};
		//basic collision function
		var isCollision = function(x1,x12,y1,y12,x2,x22,y2,y22){
			if(y1<y2&&y2<y12&&x1<x22&&x22<x12){
				return true;
			}
			if(y2<y12&&y12<y22&&x1<x22&&x22<x12){
				return true;
			}
			else{
				return false;
			}
		};
		//
		//
		//
		//
		//Displays
		//coins
			var Killcoins = 210;//the coin currency
		//
			var coinDisplay = document.createElement("div");
			coinDisplay.innerHTML=Killcoins+" coins";
			coinDisplay.style.color="white";
			coinDisplay.style.position="absolute";
			coinDisplay.style.height=gameSquareYdi/2+"px";
			coinDisplay.style.width=gameSquareXdi+"px";
			coinDisplay.style.left=gameSquareXdi/7+"px";
			coinDisplay.style.top=gameSquareYdi/2.65+"px";
			coinDisplay.style.fontSize=gameSquareXdi/6+"px";
			document.body.appendChild(coinDisplay);
			//function for the towers cost display
			var costDisplay=[];
			var towerCostDisplay = function(x,y,cost){
				var coinForTower = document.createElement("div");
				costDisplay.push(coinForTower);
				coinForTower.innerHTML=cost+"coins";
				coinForTower.setAttribute("class","towerCostDis");
				coinForTower.style.color="white";
				coinForTower.style.position="absolute";
				coinForTower.style.height=gameSquareYdi/2+"px";
				coinForTower.style.width=gameSquareXdi+"px";
				coinForTower.style.fontSize=gameSquareXdi/6+"px";
				coinForTower.style.left=x+"px";
				coinForTower.style.top=y+"px";
				document.body.appendChild(coinForTower);
			};
			//
			towerCostDisplay(5*gameSquareXdi*1.05,2*gameSquareYdi/1.85,40);
			towerCostDisplay(6*gameSquareXdi*1.04,2*gameSquareYdi/1.85,100);
			towerCostDisplay(7*gameSquareXdi*1.03,2*gameSquareYdi/1.85,180);
			towerCostDisplay(8*gameSquareXdi*1.025,2*gameSquareYdi/1.85,220);
			towerCostDisplay(9*gameSquareXdi*1.025,2*gameSquareYdi/1.85,460);
			towerCostDisplay(10*gameSquareXdi*1.02,2*gameSquareYdi/1.85,380);
			towerCostDisplay(11*gameSquareXdi*1.02,2*gameSquareYdi/1.85,250);
			//
		//
		//round
			//for the round display you use enemyRound
			var roundDisplay = document.createElement("div");
			roundDisplay.innerHTML="Round: "+enemyRound;
			roundDisplay.style.color="white";
			roundDisplay.style.position="absolute";
			roundDisplay.style.height=gameSquareYdi/2+"px";
			roundDisplay.style.width=gameSquareXdi+"px";
			roundDisplay.style.left=gameSquareXdi*1.2+"px";
			roundDisplay.style.top=gameSquareYdi/2.65+"px";
			roundDisplay.style.fontSize=gameSquareXdi/6+"px";
			document.body.appendChild(roundDisplay);
		//
		//
		//background/ change game state
		//removes everything from the playing screen
		var removeGameScreen = function(){
			for(var i=0;i<gameSquares.length;i++){
				gameSquares[i].style.display="none";
			}
			var allDefenders = document.getElementsByClassName("defence");
			for(var i=0;i<allDefenders.length;i++){
				allDefenders[i].style.display="none";
			}
			for(var i=0;i<towers.length;i++){
				towers[i].hide();
			}
			for(var i=0;i<bulletIntervals.length;i++){
				clearInterval(bulletIntervals[i]);
			}
			for(var i=0;i<bullets.length;i++){
				bullets[i].hide();
			}
			clearInterval(enemyInterval);
			for(var i=0;i<enemies.length;i++){
				enemies[i].hide();
			}
			coinDisplay.style.display="none";
			roundDisplay.style.display="none";
			for(var i=0;i<costDisplay.length;i++){
				costDisplay[i].style.display="none";
			}
		};
		//adds everything from the playing screen back
		var addGameScreen = function(){
			for(var i=0;i<gameSquares.length;i++){
				gameSquares[i].style.display="inline";
			}
			var allDefenders = document.getElementsByClassName("defence");
			for(var i=0;i<allDefenders.length;i++){
				allDefenders[i].style.display="inline";
			}
			enemyRound=0;
			enemyInterval = setInterval(enemySpawn,200);
			coinDisplay.style.display="inline";
			roundDisplay.style.display="inline";
			for(var i=0;i<costDisplay.length;i++){
				costDisplay[i].style.display="inline";
			}
			Killcoins=210;
		};
		var screenPreps = function(){
			document.body.style.background="linear-gradient(80deg,white 0%, lightgray 40%, black 100%)";
			homeText = document.createElement("div");
			homeText.style.position="absolute";
			homeText.style.left=width/3+"px";
			homeText.style.top=height/10+"px";
			homeText.style.height=gameSquareYdi*1.5+"px";
			homeText.style.width=gameSquareXdi*12+"px";
			homeText.style.color="black";	
			homeText.style.fontSize=gameSquareXdi*1.5+"px";
			homeText.innerHTML="ALVAX";
			homeText.style.fontFamily="cursive";
			homeText.style.display="none";
			document.body.appendChild(homeText);
			homeButton = document.createElement("button");
			homeButton.style.position="absolute";
			homeButton.style.left=width/3+"px";
			homeButton.style.top=height/2+"px";
			homeButton.style.height=gameSquareYdi*1.5+"px";
			homeButton.style.width=gameSquareXdi*5+"px";
			homeButton.style.borderRadius=gameSquareXdi/2+"px";
			homeButton.style.background="linear-gradient(92.83deg, #ff7426 0, #f93a13 100%)";
			homeButton.style.fontSize=gameSquareXdi/2+"px";
			homeButton.innerHTML="START!!!";
			homeButton.style.display="none";
			document.body.appendChild(homeButton);
			homeButton.onclick=function(evt){
				changeGameState("playingDelHome");
			};

			deathRound = document.createElement("div");
			deathRound.style.position="absolute";
			deathRound.style.left=width/6+"px";
			deathRound.style.top=height/6+"px";
			deathRound.style.color="orange";
			deathRound.style.height=gameSquareYdi*2+"px";
			deathRound.style.width=gameSquareXdi*15+"px";
			deathRound.style.fontSize=gameSquareXdi+"px";
			deathRound.innerHTML="You survived for "+enemyRound+" waves";
			deathRound.style.display="none";
			document.body.appendChild(deathRound);
			deathButtonHome = document.createElement("button");
			deathButtonHome.style.position="absolute";
			deathButtonHome.style.left=width/1.2+"px";
			deathButtonHome.style.top=height/1.37+"px";
			deathButtonHome.style.height=gameSquareYdi+"px";
			deathButtonHome.style.width=gameSquareXdi*2.2+"px";
			deathButtonHome.style.borderRadius=gameSquareXdi/4+"px";
			deathButtonHome.style.background="linear-gradient(92.83deg, #ff7426 0, #f93a13 100%)";
			deathButtonHome.innerHTML="To home";
			deathButtonHome.style.display="none";
			deathButtonHome.style.fontSize=gameSquareXdi/4+"px";
			document.body.appendChild(deathButtonHome);
			deathButtonHome.onclick=function(evt){
				changeGameState("home");
			};
			deathButtonGame = document.createElement("button");
			deathButtonGame.style.position="absolute";
			deathButtonGame.style.left=width/1.2+"px";
			deathButtonGame.style.top=height/1.15+"px";
			deathButtonGame.style.height=gameSquareYdi+"px";
			deathButtonGame.style.width=gameSquareXdi*2.2+"px";
			deathButtonGame.style.borderRadius=gameSquareXdi/4+"px";
			deathButtonGame.style.background="linear-gradient(92.83deg, #ff7426 0, #f93a13 100%)";
			deathButtonGame.innerHTML="Play again";
			deathButtonGame.style.display="none";
			deathButtonGame.style.fontSize=gameSquareXdi/4+"px";
			document.body.appendChild(deathButtonGame);
			deathButtonGame.onclick=function(evt){
				changeGameState("playingDelDead");
			};
		};
		var deathRound = null;
		var deathButtonHome = null;
		var deathButtonGame = null;
		var homeText = null;
		var homeButton = null;
		//acuall game state chaning function
		var changeGameState = function(state){
			if(state === "dead"){
				removeGameScreen();
				getLeague();
				document.body.style.background="red";
				enterButton.style.top=gameSquareYdi*3.4+"px";
				scoreName.style.top=gameSquareYdi*3.4+"px";
				nameText.style.top=gameSquareYdi*3.4+"px";
				scoreName.style.display="inline";
	      		enterButton.style.display="inline";
	      		nameText.style.display="inline";
				deathRound.style.display="inline";
				deathButtonHome.style.display="inline";
				deathButtonGame.style.display="inline";
				towers.length=0;
			}
			else if(state === "playingDelDead"){
				scoreName.style.display="none";
	      		enterButton.style.display="none";
	      		nameText.style.display="none";
				var leaderBoard = document.getElementById("leaguetable");
				if(leaderBoard!==null){
					leaderBoard.style.display="none";
				}
				addGameScreen();
				deathRound.style.display="none";
				deathButtonHome.style.display="none";
				deathButtonGame.style.display="none";
				document.body.style.background="white";
			}
			else if(state ==="playingDelHome"){
				addGameScreen();
				homeText.style.display="none";
				homeButton.style.display="none";
				document.body.style.background="white";
			}
			else if(state === "home"){
				scoreName.style.display="none";
	      		enterButton.style.display="none";
	      		nameText.style.display="none";
				removeGameScreen();
				var leaderBoard = document.getElementById("leaguetable");
				if(leaderBoard!==null){
					leaderBoard.style.display="none";
				}
				document.body.style.background="linear-gradient(80deg,white 0%, lightgray 40%, black 100%)";
				deathRound.style.display="none";
				deathButtonHome.style.display="none";
				deathButtonGame.style.display="none";
				homeText.style.display="inline";
				homeButton.style.display="inline";
			}
		};
		screenPreps();
		changeGameState("home");
		var visChange = function() {
		  if (document.visibilityState === 'hidden') {
		  	cancelAnimationFrame(requestId);
		  	requestId=null;
		  	for(i=0;i<bulletIntervals.length;i++){
		  		clearInterval(bulletIntervals[i]);
		  	}
		  }
		  else if(document.visibilityState ==='visible'){
		  	for(i=0;i<towers.length;i++){
		  		towers[i].unpause();
		  	}
		  	startAnimating(30);
		  }
		};
		//global movement function
		var requestId = null;
		var globalMove = function(){
			requestId = window.requestAnimationFrame(globalMove);
			now = Date.now();
    		elapsed = now - then;
    		if (elapsed > fpsInterval) {
    			then = now - (elapsed % fpsInterval);
				coinDisplay.innerHTML=Killcoins+" coins";
				roundDisplay.innerHTML="Round "+enemyRound;
				bulletHitEnemy();
				enemyHitTower();
				for(var i=0;i<bullets.length;i++){
					bullets[i].move();
				}
				for(var i=0;i<enemies.length;i++){
					enemies[i].move();
				}
				deathRound.innerHTML="You survived for "+enemyRound+" waves";
				DisposeHiddenBullets(bullets);
				DisposeHiddenEnemies(enemies);
			}
		};
		var stop = false;
		var frameCount = 0;
		var fps, fpsInterval, startTime, now, then, elapsed;
		function startAnimating(fps) {
		    fpsInterval = 1000 / fps;
		    then = Date.now();
		    startTime = then;
		    globalMove();
		}
		startAnimating(30);
		document.addEventListener("visibilitychange", visChange);
		//things can do:
		//random tips
		//leaderboard with name,round and enemies killed
		//have a outside game money that you can use to buy even more towers(the way to pull in the money is by computer not username)
		//add upgrading towers???